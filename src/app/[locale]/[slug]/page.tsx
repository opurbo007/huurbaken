import type { Metadata } from "next";
import { hasLocale } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { InformationalPage } from "@/components/informational-page";
import { LegalPage, type LegalPageKey } from "@/components/legal-page";
import { routing } from "@/i18n/routing";

const legalPages = {
  "legal-notice": "legalNotice",
  impressum: "legalNotice",
  privacy: "privacy",
  terms: "terms",
} as const satisfies Record<string, LegalPageKey>;
const contentPages = {
  "how-it-works": "howItWorks",
  about: "about",
  faq: "faq",
} as const;
const slugs = { ...legalPages, ...contentPages };
type Slug = keyof typeof slugs;
function isSlug(slug: string): slug is Slug {
  return Object.hasOwn(slugs, slug);
}

export function generateStaticParams() {
  return Object.keys(slugs).map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  if (!hasLocale(routing.locales, locale) || !isSlug(slug)) notFound();
  setRequestLocale(locale);
  const brand = await getTranslations({ locale, namespace: "metadata" });
  const isLegal = Object.hasOwn(legalPages, slug);
  const isImpressum = slug === "impressum";
  const pageKey = slugs[slug];
  let title: string;
  let description: string;
  if (isImpressum) {
    const copy = await getTranslations({
      locale,
      namespace: "pages.impressum",
    });
    title = copy("title");
    description = copy("description");
  } else if (isLegal) {
    const copy = await getTranslations({
      locale,
      namespace: `legalPages.${pageKey as LegalPageKey}`,
    });
    title = copy("title");
    description = copy("body");
  } else {
    const copy = await getTranslations({
      locale,
      namespace: `pages.${pageKey as "howItWorks" | "about" | "faq"}`,
    });
    title = copy("title");
    description = copy("description");
  }
  const fullTitle = `${title} | ${brand("brandName")}`;

  return {
    title: fullTitle,
    description,
    openGraph: {
      title: fullTitle,
      description,
      type: "website",
      locale: locale === "nl" ? "nl_NL" : "en_GB",
      url: `/${locale}/${slug}`,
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
      canonical: `/${locale}/${slug}`,
      languages: Object.fromEntries(
        routing.locales.map((supportedLocale) => [
          supportedLocale,
          `/${supportedLocale}/${slug}`,
        ]),
      ),
    },
  };
}

export default async function ContentRoute({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  if (!hasLocale(routing.locales, locale) || !isSlug(slug)) notFound();
  setRequestLocale(locale);

  if (slug in legalPages) {
    const page = legalPages[slug as keyof typeof legalPages];
    return <LegalPage page={page} />;
  }
  return (
    <InformationalPage page={contentPages[slug as keyof typeof contentPages]} />
  );
}
