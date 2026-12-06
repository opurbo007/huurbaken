"use client";

import { useTranslations } from "next-intl";
import { Button } from "@/components/button";
import { Container } from "@/components/container";
import { Section } from "@/components/section";

export default function LocaleError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  const t = useTranslations("systemPages.error");
  return (
    <main id="main-content" tabIndex={-1}>
      <Section>
        <Container className="text-center">
          <h1 className="text-4xl font-semibold text-ink">{t("title")}</h1>
          <p className="mx-auto mt-4 max-w-xl leading-7 text-ink-muted">
            {t("description")}
          </p>
          <Button className="mt-8" onClick={reset}>
            {t("retry")}
          </Button>
        </Container>
      </Section>
    </main>
  );
}
