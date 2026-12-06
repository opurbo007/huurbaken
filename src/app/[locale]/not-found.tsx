"use client";

import { useTranslations } from "next-intl";
import { Link } from "@/i18n/routing";
import { ButtonLink } from "@/components/button";
import { Container } from "@/components/container";
import { Section } from "@/components/section";

export default function LocaleNotFound() {
  const t = useTranslations("systemPages.notFound");
  return (
    <main id="main-content" tabIndex={-1}>
      <Section>
        <Container className="text-center">
          <p className="font-semibold text-amber-text">404</p>
          <h1 className="mt-3 text-4xl font-semibold text-ink">{t("title")}</h1>
          <p className="mx-auto mt-4 max-w-xl leading-7 text-ink-muted">
            {t("description")}
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <ButtonLink href="/">{t("home")}</ButtonLink>
            <Link
              className="inline-flex min-h-11 items-center rounded-lg border border-petrol px-5 font-semibold text-petrol"
              href="/contact"
            >
              {t("contact")}
            </Link>
          </div>
        </Container>
      </Section>
    </main>
  );
}
