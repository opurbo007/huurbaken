import type { MetadataRoute } from "next";
import { routing } from "@/i18n/routing";

const paths = [
  "",
  "/how-it-works",
  "/about",
  "/faq",
  "/contact",
  "/privacy",
  "/terms",
  "/impressum",
] as const;

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl =
    process.env.NEXT_PUBLIC_SITE_URL ?? "https://huurbaken.example";
  const lastModified = new Date();

  return routing.locales.flatMap((locale) =>
    paths.map((path) => ({
      url: new URL(`/${locale}${path}`, baseUrl).toString(),
      lastModified,
      changeFrequency: path === "" ? "weekly" : "monthly",
      priority: path === "" ? 1 : path === "/contact" ? 0.8 : 0.7,
      alternates: {
        languages: Object.fromEntries(
          routing.locales.map((alternate) => [
            alternate,
            new URL(`/${alternate}${path}`, baseUrl).toString(),
          ]),
        ),
      },
    })),
  );
}
