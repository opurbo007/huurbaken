"use client";

import { useTranslations } from "next-intl";
import { Container } from "@/components/container";
import { Section } from "@/components/section";

export default function LocaleLoading() {
  const t = useTranslations("systemPages.loading");
  return (
    <main id="main-content" aria-busy="true" aria-live="polite">
      <Section>
        <Container>
          <p className="sr-only">{t("label")}</p>
          <div
            className="mx-auto max-w-3xl animate-pulse motion-reduce:animate-none"
            aria-hidden="true"
          >
            <div className="h-10 w-2/3 rounded bg-cream-dark" />
            <div className="mt-5 h-5 w-full rounded bg-cream-dark" />
            <div className="mt-3 h-5 w-5/6 rounded bg-cream-dark" />
            <div className="mt-10 h-64 rounded-2xl bg-cream-dark" />
          </div>
        </Container>
      </Section>
    </main>
  );
}
