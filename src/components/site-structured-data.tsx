import { getTranslations } from "next-intl/server";
import type { Locale } from "@/i18n/routing";

export async function SiteStructuredData({ locale }: { locale: Locale }) {
  const t = await getTranslations({ locale, namespace: "metadata" });
  const baseUrl =
    process.env.NEXT_PUBLIC_SITE_URL ?? "https://huurbaken.example";
  const siteUrl = new URL(`/${locale}`, baseUrl).toString();
  const data = [
    {
      "@context": "https://schema.org",
      "@type": "Organization",
      name: "Huurbaken GmbH",
      description: t("description"),
      url: siteUrl,
      address: {
        "@type": "PostalAddress",
        streetAddress: "Musterstraße 18",
        postalCode: "10115",
        addressLocality: "Berlin",
        addressCountry: "DE",
      },
      telephone: "+49 30 5550 1840",
      email: "kontakt@example.invalid",
      additionalProperty: {
        "@type": "PropertyValue",
        name: "Data status",
        value: "Fictional company and test data",
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "WebSite",
      name: "Huurbaken",
      description: t("description"),
      url: siteUrl,
      inLanguage: locale === "nl" ? "nl-NL" : "en",
    },
  ];

  return (
    <>
      {data.map((item) => (
        <script
          key={item["@type"]}
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(item).replace(/</g, "\\u003c"),
          }}
        />
      ))}
    </>
  );
}
