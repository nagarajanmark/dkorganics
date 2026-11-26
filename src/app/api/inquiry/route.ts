import { NextResponse } from "next/server";
import nodemailer from "nodemailer";
import { CONTACT_INFO } from "@/data/siteContent";

interface InquiryPayload {
  name?: string;
  mobile?: string;
  location?: string;
  product?: string;
  quantity?: string;
  message?: string;
  consent?: boolean;
  website?: string; // honeypot
}

const ALLOWED_PRODUCTS = new Set([
  "Neem Cake Powder / வேப்பம் புண்ணாக்கு",
  "Neem Oil / வேப்ப எண்ணெய்",
  "Bulk Supply — Neem Cake Powder / வேப்பம் புண்ணாக்கு",
  "Bulk Supply — Neem Oil / வேப்ப எண்ணெய்",
]);

// Allow English & Tamil letters, spaces, dots, hyphens, apostrophes (2–80 chars)
const NAME_REGEX = /^[A-Za-z\u0B80-\u0BFF\s.'-]{2,80}$/;
// Strict 10-digit Indian mobile number
const MOBILE_REGEX = /^[6-9]\d{9}$/;

// Bounded in-memory per-IP rate limiter (5 requests per 10 minutes)
const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;
const RATE_LIMIT_MAX = 5;
const MAX_RATE_LIMIT_ENTRIES = 1000;
const MAX_BODY_BYTES = 16 * 1024;
const rateLimitStore = new Map<string, { count: number; resetAt: number }>();

function pruneRateLimitStore(now: number) {
  for (const [key, entry] of rateLimitStore.entries()) {
    if (now > entry.resetAt) {
      rateLimitStore.delete(key);
    }
  }
  while (rateLimitStore.size >= MAX_RATE_LIMIT_ENTRIES) {
    const oldestKey = rateLimitStore.keys().next().value;
    if (!oldestKey) break;
    rateLimitStore.delete(oldestKey);
  }
}

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const entry = rateLimitStore.get(ip);
  if (!entry || now > entry.resetAt) {
    if (rateLimitStore.size >= MAX_RATE_LIMIT_ENTRIES) {
      pruneRateLimitStore(now);
    }
    rateLimitStore.set(ip, { count: 1, resetAt: now + RATE_LIMIT_WINDOW_MS });
    return false;
  }
  if (entry.count >= RATE_LIMIT_MAX) {
    return true;
  }
  entry.count += 1;
  return false;
}

function getClientIp(request: Request): string {
  const cfIp = request.headers.get("cf-connecting-ip")?.trim();
  if (cfIp) return cfIp;
  const realIp = request.headers.get("x-real-ip")?.trim();
  if (realIp) return realIp;
  const forwardedFor = request.headers.get("x-forwarded-for") ?? "";
  return forwardedFor.split(",")[0]?.trim() || "unknown";
}

function stripControlChars(value: string): string {
  return value.replace(/[\r\n\t\0<>]/g, " ").trim();
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export async function POST(request: Request) {
  try {
    const contentType = request.headers.get("content-type") ?? "";
    if (!contentType.toLowerCase().includes("application/json")) {
      return NextResponse.json(
        { error: "Unsupported content type." },
        { status: 415 }
      );
    }

    const contentLength = Number(request.headers.get("content-length") ?? 0);
    if (Number.isFinite(contentLength) && contentLength > MAX_BODY_BYTES) {
      return NextResponse.json(
        { error: "Request payload is too large." },
        { status: 413 }
      );
    }

    const clientIp = getClientIp(request);

    if (isRateLimited(clientIp)) {
      return NextResponse.json(
        {
          error:
            "Too many enquiries submitted. Please wait a few minutes or contact us on WhatsApp.",
        },
        { status: 429 }
      );
    }

    let body: InquiryPayload;
    try {
      const rawBody = await request.text();
      if (Buffer.byteLength(rawBody, "utf8") > MAX_BODY_BYTES) {
        return NextResponse.json(
          { error: "Request payload is too large." },
          { status: 413 }
        );
      }
      body = JSON.parse(rawBody) as InquiryPayload;
    } catch {
      return NextResponse.json(
        { error: "Invalid request payload." },
        { status: 400 }
      );
    }

    // Silent honeypot check for automated bots
    if (body.website && body.website.trim().length > 0) {
      return NextResponse.json({ success: true });
    }

    const name = stripControlChars(body.name ?? "");
    const mobile = (body.mobile ?? "").replace(/\D/g, "");
    const location = stripControlChars(body.location ?? "").slice(0, 120);
    const product = ALLOWED_PRODUCTS.has(body.product ?? "")
      ? (body.product as string)
      : "Neem Cake Powder / வேப்பம் புண்ணாக்கு";
    const quantity = stripControlChars(body.quantity ?? "").slice(0, 60);
    const message = (body.message ?? "")
      .replace(/[<>]/g, "")
      .trim()
      .slice(0, 1000);
    const consent = Boolean(body.consent);

    if (!NAME_REGEX.test(name)) {
      return NextResponse.json(
        {
          error:
            "Please enter a valid name (letters only, 2–80 characters).",
        },
        { status: 400 }
      );
    }

    if (!MOBILE_REGEX.test(mobile)) {
      return NextResponse.json(
        {
          error: "Please enter a valid 10-digit mobile number.",
        },
        { status: 400 }
      );
    }

    if (!consent) {
      return NextResponse.json(
        { error: "Consent is required to submit an enquiry." },
        { status: 400 }
      );
    }

    const smtpUser = process.env.SMTP_USER;
    const smtpPass = process.env.SMTP_PASS;

    if (!smtpUser || !smtpPass) {
      return NextResponse.json(
        {
          error:
            "Email service is not configured yet. Please use WhatsApp Enquiry or call us directly.",
        },
        { status: 503 }
      );
    }

    const smtpHost = process.env.SMTP_HOST || "smtp.gmail.com";
    const smtpPort = Number(process.env.SMTP_PORT || 465);
    const smtpSecure =
      process.env.SMTP_SECURE !== undefined
        ? process.env.SMTP_SECURE === "true"
        : smtpPort === 465;

    const toEmail = process.env.INQUIRY_TO_EMAIL || CONTACT_INFO.email;

    const transporter = nodemailer.createTransport({
      host: smtpHost,
      port: smtpPort,
      secure: smtpSecure,
      connectionTimeout: 10_000,
      greetingTimeout: 10_000,
      socketTimeout: 15_000,
      auth: {
        user: smtpUser,
        pass: smtpPass,
      },
    });

    const subject = `New Product Enquiry: ${product} — ${name}`;

    const textBody = [
      `New Enquiry from DK ORGANIC Website`,
      `-------------------------------------`,
      `Name / பெயர்: ${name}`,
      `Mobile / கைபேசி எண்: ${mobile}`,
      `District & Village / மாவட்டம் & கிராமம்: ${location || "Not provided"}`,
      `Product / தயாரிப்பு: ${product}`,
      `Quantity / அளவு: ${quantity || "Not specified"}`,
      `Message / செய்தி: ${message || "None"}`,
    ].join("\n");

    const htmlBody = `
      <div style="font-family: Arial, sans-serif; color: #0C1A0E; max-width: 600px; margin: 0 auto; border: 1px solid #e2e8e0; border-radius: 12px; overflow: hidden;">
        <div style="background-color: #064B16; color: #ffffff; padding: 20px 24px;">
          <h2 style="margin: 0; font-size: 18px;">New Product &amp; Order Enquiry</h2>
          <p style="margin: 4px 0 0; font-size: 13px; opacity: 0.85;">DK Organic Agro Mills · Vanamadevi, Cuddalore</p>
        </div>
        <div style="padding: 24px; background-color: #ffffff;">
          <table style="width: 100%; border-collapse: collapse; font-size: 14px;">
            <tr>
              <td style="padding: 8px 0; color: #4A5A4C; width: 170px;"><strong>Name / பெயர்</strong></td>
              <td style="padding: 8px 0;">${escapeHtml(name)}</td>
            </tr>
            <tr>
              <td style="padding: 8px 0; color: #4A5A4C;"><strong>Mobile / கைபேசி</strong></td>
              <td style="padding: 8px 0;">${escapeHtml(mobile)}</td>
            </tr>
            <tr>
              <td style="padding: 8px 0; color: #4A5A4C;"><strong>District &amp; Village</strong></td>
              <td style="padding: 8px 0;">${escapeHtml(location || "Not provided")}</td>
            </tr>
            <tr>
              <td style="padding: 8px 0; color: #4A5A4C;"><strong>Product / தயாரிப்பு</strong></td>
              <td style="padding: 8px 0;">${escapeHtml(product)}</td>
            </tr>
            <tr>
              <td style="padding: 8px 0; color: #4A5A4C;"><strong>Quantity / அளவு</strong></td>
              <td style="padding: 8px 0;">${escapeHtml(quantity || "Not specified")}</td>
            </tr>
            <tr>
              <td style="padding: 8px 0; color: #4A5A4C; vertical-align: top;"><strong>Message / செய்தி</strong></td>
              <td style="padding: 8px 0; white-space: pre-wrap;">${escapeHtml(message || "None")}</td>
            </tr>
          </table>
        </div>
      </div>
    `;

    await transporter.sendMail({
      from: `"DK ORGANIC Website" <${smtpUser}>`,
      to: toEmail,
      subject,
      text: textBody,
      html: htmlBody,
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Failed to send inquiry email:", error);
    return NextResponse.json(
      {
        error:
          "Could not send email right now. Please try WhatsApp Enquiry or call us directly.",
      },
      { status: 500 }
    );
  }
}
