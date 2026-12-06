import type { Metadata } from "next";
import { hasLocale } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { InformationalPage } from "@/components/informational-page";
import { routing } from "@/i18n/routing";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: "pages.faq" });
  const brand = await getTranslations({ locale, namespace: "metadata" });
  const title = `${t("title")} | ${brand("brandName")}`;
  return {
    title,
    description: t("description"),
    openGraph: {
      title,
      description: t("description"),
      type: "website",
      locale: locale === "nl" ? "nl_NL" : "en_GB",
      url: `/${locale}/faq`,
      images: [
        {
          url: `/${locale}/opengraph-image`,
          alt:
            locale === "nl"
              ? "Huurbaken — een zorgvuldig gesprek over uw verhuurde pand"
              : "Huurbaken — a considered conversation about your rented property",
        },
      ],
    },
    alternates: {
      canonical: `/${locale}/faq`,
      languages: Object.fromEntries(
        routing.locales.map((item) => [item, `/${item}/faq`]),
      ),
    },
  };
}

export default async function FaqPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: "homePage.faq" });
  const questions = ["q1", "q2", "q3", "q4", "q5", "q6", "q7", "q8"] as const;
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: questions.map((key) => ({
      "@type": "Question",
      name: t(`${key}.question`),
      acceptedAnswer: { "@type": "Answer", text: t(`${key}.answer`) },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <InformationalPage page="faq" />
    </>
  );
}
