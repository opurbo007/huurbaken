import { useTranslations } from "next-intl";
import { Accordion } from "@/components/accordion";
import { ButtonLink } from "@/components/button";
import { Card } from "@/components/card";
import { Container } from "@/components/container";
import { Section } from "@/components/section";

type PageName = "howItWorks" | "about" | "faq";

export function InformationalPage({ page }: { page: PageName }) {
  const t = useTranslations(`pages.${page}`);

  return (
    <main id="main-content" tabIndex={-1}>
      <Section>
        <Container>
          <header className="mx-auto mb-12 max-w-3xl text-center">
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.14em] text-amber-text">
              {t("eyebrow")}
            </p>
            <h1 className="text-4xl font-semibold leading-tight text-ink sm:text-5xl">
              {t("title")}
            </h1>
            <p className="mt-5 text-lg leading-8 text-ink-muted">
              {t("intro")}
            </p>
          </header>

          {page === "howItWorks" ? (
            <ol className="mx-auto grid max-w-5xl gap-5 md:grid-cols-2">
              {(["step1", "step2", "step3", "step4"] as const).map(
                (step, index) => (
                  <li key={step}>
                    <Card className="h-full">
                      <p className="text-sm font-semibold text-amber-text">
                        {t(`${step}.timing`)} · {index + 1}
                      </p>
                      <h2 className="mt-2 text-2xl font-semibold text-ink">
                        {t(`${step}.title`)}
                      </h2>
                      <p className="mt-3 leading-7 text-ink-muted">
                        {t(`${step}.body`)}
                      </p>
                    </Card>
                  </li>
                ),
              )}
            </ol>
          ) : page === "about" ? (
            <div className="mx-auto grid max-w-5xl gap-6 lg:grid-cols-2">
              <Card>
                <h2 className="text-2xl font-semibold text-ink">
                  {t("storyTitle")}
                </h2>
                <p className="mt-4 leading-7 text-ink-muted">
                  {t("storyBody")}
                </p>
              </Card>
              <Card>
                <h2 className="text-2xl font-semibold text-ink">
                  {t("valuesTitle")}
                </h2>
                <ul className="mt-4 space-y-4">
                  {(["value1", "value2", "value3"] as const).map((value) => (
                    <li key={value}>
                      <h3 className="font-semibold text-ink">
                        {t(`${value}.title`)}
                      </h3>
                      <p className="mt-1 leading-7 text-ink-muted">
                        {t(`${value}.body`)}
                      </p>
                    </li>
                  ))}
                </ul>
              </Card>
              <Card className="lg:col-span-2">
                <h2 className="text-2xl font-semibold text-ink">
                  {t("teamTitle")}
                </h2>
                <p className="mt-2 text-sm text-ink-muted">
                  {t("fictionalTeam")}
                </p>
                <ul className="mt-5 grid gap-4 sm:grid-cols-3">
                  {(["person1", "person2", "person3"] as const).map(
                    (person) => (
                      <li key={person} className="rounded-xl bg-cream p-4">
                        <h3 className="font-semibold text-ink">
                          {t(`${person}.name`)}
                        </h3>
                        <p className="mt-1 text-sm text-ink-muted">
                          {t(`${person}.role`)}
                        </p>
                      </li>
                    ),
                  )}
                </ul>
              </Card>
            </div>
          ) : (
            <div className="mx-auto max-w-3xl">
              {(["q1", "q2", "q3", "q4", "q5", "q6", "q7", "q8"] as const).map(
                (question) => (
                  <Accordion
                    key={question}
                    title={t(`${question}.question`)}
                    headingLevel={2}
                  >
                    {t(`${question}.answer`)}
                  </Accordion>
                ),
              )}
            </div>
          )}

          <div className="mt-12 text-center">
            <ButtonLink href="/contact">{t("cta")}</ButtonLink>
          </div>
        </Container>
      </Section>
    </main>
  );
}
