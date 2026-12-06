import { useTranslations } from "next-intl";
import { Card } from "@/components/card";
import { Section } from "@/components/section";

export type LegalPageKey = "legalNotice" | "privacy" | "terms";

export function LegalPage({ page }: { page: LegalPageKey }) {
  const t = useTranslations(`legalPages.${page}`);

  return (
    <main id="main-content" tabIndex={-1}>
      <Section>
        <Card className="mx-auto max-w-3xl">
          <h1 className="text-4xl font-semibold text-ink sm:text-5xl">
            {t("title")}
          </h1>
          <p className="mt-6 text-lg leading-8 text-ink-muted">{t("body")}</p>
        </Card>
      </Section>
    </main>
  );
}
