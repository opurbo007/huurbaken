import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  const baseUrl =
    process.env.NEXT_PUBLIC_SITE_URL ?? "https://huurbaken.example";

  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/api/", "/nl/thank-you", "/en/thank-you"],
    },
    sitemap: new URL("/sitemap.xml", baseUrl).toString(),
  };
}
