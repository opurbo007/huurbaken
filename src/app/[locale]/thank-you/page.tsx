import type { Metadata } from "next";
import { CheckCircle2 } from "lucide-react";
import { hasLocale } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { ButtonLink } from "@/components/button";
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
  const t = await getTranslations({ locale, namespace: "thankYou" });
  return { title: t("title") };
}

export default async function ThankYouPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: "thankYou" });

  return (
    <main id="main-content" tabIndex={-1}>
      <Section>
        <Container>
          <Card className="mx-auto max-w-2xl p-6 text-center sm:p-10">
            <CheckCircle2
              aria-hidden="true"
              className="mx-auto size-14 text-success"
            />
            <h1 className="mt-5 text-4xl font-semibold text-ink sm:text-5xl">
              {t("title")}
            </h1>
            <p className="mt-4 text-lg leading-8 text-ink-muted">
              {t("description")}
            </p>
            <h2 className="mt-9 text-left text-xl font-semibold text-ink">
              {t("nextTitle")}
            </h2>
            <ol className="mt-4 flex flex-col gap-3 text-left text-ink-muted">
              {[t("stepOne"), t("stepTwo"), t("stepThree")].map(
                (step, index) => (
                  <li key={step} className="flex items-start gap-3">
                    <span
                      aria-hidden="true"
                      className="flex size-7 shrink-0 items-center justify-center rounded-full bg-petrol-pale text-sm font-semibold text-petrol"
                    >
                      {index + 1}
                    </span>
                    <span>{step}</span>
                  </li>
                ),
              )}
            </ol>
            <ButtonLink href="/" className="mt-8">
              {t("homeLink")}
            </ButtonLink>
          </Card>
        </Container>
      </Section>
    </main>
  );
}
