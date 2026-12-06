import { Fraunces, Inter } from "next/font/google";
import type { Metadata } from "next";
import { NextIntlClientProvider } from "next-intl";
import { setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { hasLocale } from "next-intl";
import { routing } from "@/i18n/routing";
import { getTranslations } from "next-intl/server";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { SiteStructuredData } from "@/components/site-structured-data";
import en from "@/messages/en.json";
import nl from "@/messages/nl.json";
import "../globals.css";

const messagesByLocale = { nl, en } satisfies Record<
  (typeof routing.locales)[number],
  typeof en
>;

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  preload: true,
  display: "swap",
});
const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  preload: true,
  display: "swap",
});

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: "metadata" });
  const title = t("title");
  const description = t("description");
  return {
    metadataBase: new URL(
      process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
    ),
    icons: {
      icon: [
        { url: "/favicon.ico", sizes: "any" },
        { url: "/favicon.svg", type: "image/svg+xml" },
        { url: "/icon-192.png", sizes: "192x192", type: "image/png" },
        { url: "/icon-512.png", sizes: "512x512", type: "image/png" },
      ],
      apple: [
        { url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
      ],
    },
    title,
    description,
    openGraph: {
      title,
      description,
      siteName: t("brandName"),
      type: "website",
      locale: locale === "nl" ? "nl_NL" : "en_GB",
      url: `/${locale}`,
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
  };
}

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);
  const messages = messagesByLocale[locale];
  const accessibility = await getTranslations({
    locale,
    namespace: "accessibility",
  });

  return (
    <html
      lang={locale}
      className={`${fraunces.variable} ${inter.variable} h-full antialiased`}
    >
      <body className="min-h-full">
        <NextIntlClientProvider locale={locale} messages={messages}>
          <SiteStructuredData locale={locale} />
          <a className="skip-link" href="#main-content">
            {accessibility("skipToContent")}
          </a>
          <SiteHeader />
          {children}
          <SiteFooter />
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
