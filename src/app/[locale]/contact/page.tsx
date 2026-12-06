import type { Metadata } from "next";
import { hasLocale } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { ContactRequestForm } from "@/components/contact-request-form";
import { Card } from "@/components/card";
import { Container } from "@/components/container";
import { Section } from "@/components/section";
import { routing } from "@/i18n/routing";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: "contactPage" });

  return {
    title: t("title"),
    description: t("description"),
    openGraph: {
      title: t("title"),
      description: t("description"),
      type: "website",
      locale: locale === "nl" ? "nl_NL" : "en_GB",
      url: `/${locale}/contact`,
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
      canonical: `/${locale}/contact`,
      languages: Object.fromEntries(
        routing.locales.map((item) => [item, `/${item}/contact`]),
      ),
    },
  };
}

export default async function ContactPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: "contactPage" });

  return (
    <main id="main-content" tabIndex={-1}>
      <Section>
        <Container>
          <div className="mx-auto mb-8 max-w-2xl text-center">
            <h1 className="text-4xl font-semibold text-ink sm:text-5xl">
              {t("formHeading")}
            </h1>
          </div>
          <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,1.5fr)_minmax(18rem,0.8fr)]">
            <ContactRequestForm />
            <Card className="lg:sticky lg:top-28">
              <h2 className="text-xl font-semibold text-ink">
                {t("detailsHeading")}
              </h2>
              <dl className="mt-5 space-y-5 text-sm leading-6">
                <div>
                  <dt className="font-semibold text-ink">
                    {t("addressLabel")}
                  </dt>
                  <dd className="text-ink-muted">
                    {t("companyName")}
                    <br />
                    {t("addressLine")}
                    <br />
                    {t("cityLine")}
                  </dd>
                </div>
                <div>
                  <dt className="font-semibold text-ink">{t("phoneLabel")}</dt>
                  <dd>
                    <a
                      className="inline-flex min-h-11 items-center text-petrol underline underline-offset-4"
                      href={`tel:${t("phoneValue")}`}
                    >
                      {t("phoneValue")}
                    </a>
                  </dd>
                </div>
                <div>
                  <dt className="font-semibold text-ink">{t("hoursLabel")}</dt>
                  <dd className="text-ink-muted">{t("hoursValue")}</dd>
                </div>
              </dl>
              <p className="mt-5 text-xs leading-5 text-ink-muted">
                {t("fictionalDetails")}
              </p>
            </Card>
          </div>
        </Container>
      </Section>
    </main>
  );
}
