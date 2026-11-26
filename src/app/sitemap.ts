import type { MetadataRoute } from "next";
import { PRODUCT_LINEUP } from "@/data/siteContent";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://dkorganics.in";

  return [
    {
      url: baseUrl,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 1,
    },
    ...PRODUCT_LINEUP.map((product) => ({
      url: `${baseUrl}/products/${product.id}`,
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: 0.9,
    })),
  ];
}
