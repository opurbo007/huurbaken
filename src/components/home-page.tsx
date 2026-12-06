import Image from "next/image";
import {
  BadgeCheck,
  Building2,
  Clock3,
  House,
  KeyRound,
  LockKeyhole,
  Scale,
  Store,
  UsersRound,
  type LucideIcon,
} from "lucide-react";
import { useTranslations } from "next-intl";
import { Accordion } from "@/components/accordion";
import { ButtonLink } from "@/components/button";
import { Card } from "@/components/card";
import { Container } from "@/components/container";
import { QuickLeadForm } from "@/components/quick-lead-form";
import { Section } from "@/components/section";
import { Stepper } from "@/components/stepper";
import type { Locale } from "@/i18n/routing";

const unsplashPhotos = {
  home: "https://images.unsplash.com/photo-1768768736208-b8f0e498e174?auto=format&fit=crop&w=1600&q=85",
  apartments:
    "https://images.unsplash.com/photo-1780686616260-2944a28024e1?auto=format&fit=crop&w=1200&q=85",
  tenants:
    "https://images.unsplash.com/photo-1747909020005-6dc48e78a4dd?auto=format&fit=crop&w=1200&q=85",
};

type IconCopy = {
  icon: LucideIcon;
  title: string;
  description: string;
};

export function HomePageContent({ locale }: { locale: Locale }) {
  const t = useTranslations("homePage");
  const facts = useTranslations("homePage.trustFacts");
  const steps = useTranslations("homePage.steps");
  const types = useTranslations("homePage.propertyTypes");
  const benefits = useTranslations("homePage.benefits");
  const testimonials = useTranslations("homePage.testimonials");
  const faq = useTranslations("homePage.faq");

  const trustFacts: IconCopy[] = [
    {
      icon: Clock3,
      title: facts("response.title"),
      description: facts("response.description"),
    },
    {
      icon: BadgeCheck,
      title: facts("noFees.title"),
      description: facts("noFees.description"),
    },
    {
      icon: Scale,
      title: facts("fairPrice.title"),
      description: facts("fairPrice.description"),
    },
    {
      icon: LockKeyhole,
      title: facts("discreet.title"),
      description: facts("discreet.description"),
    },
  ];

  const processSteps = [
    {
      label: steps("details.title"),
      description: steps("details.description"),
    },
    { label: steps("call.title"), description: steps("call.description") },
    { label: steps("offer.title"), description: steps("offer.description") },
    { label: steps("notary.title"), description: steps("notary.description") },
  ];

  const propertyTypes: IconCopy[] = [
    {
      icon: House,
      title: types("singleFamily.title"),
      description: types("singleFamily.description"),
    },
    {
      icon: Building2,
      title: types("apartmentBuilding.title"),
      description: types("apartmentBuilding.description"),
    },
    {
      icon: Store,
      title: types("mixedUse.title"),
      description: types("mixedUse.description"),
    },
    {
      icon: UsersRound,
      title: types("portfolio.title"),
      description: types("portfolio.description"),
    },
  ];

  const ownerBenefits = [
    benefits("noRenovation"),
    benefits("noBroker"),
    benefits("tenantsStay"),
  ];

  const questions = [
    { question: faq("q1.question"), answer: faq("q1.answer") },
    { question: faq("q2.question"), answer: faq("q2.answer") },
    { question: faq("q3.question"), answer: faq("q3.answer") },
    { question: faq("q4.question"), answer: faq("q4.answer") },
    { question: faq("q5.question"), answer: faq("q5.answer") },
    { question: faq("q6.question"), answer: faq("q6.answer") },
    { question: faq("q7.question"), answer: faq("q7.answer") },
    { question: faq("q8.question"), answer: faq("q8.answer") },
  ];
  const faqStructuredData = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: questions.map(({ question, answer }) => ({
      "@type": "Question",
      name: question,
      acceptedAnswer: { "@type": "Answer", text: answer },
    })),
  };
  const testimonialKeys = ["first", "second"] as const;

  return (
    <main id="main-content" tabIndex={-1}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(faqStructuredData).replace(/</g, "\\u003c"),
        }}
      />
      <Section
        id="home"
        className="overflow-hidden pb-16 pt-10 sm:pb-24 sm:pt-16"
      >
        <div className="grid items-center gap-12 lg:grid-cols-[1fr_0.9fr] lg:gap-16">
          <div className="max-w-2xl">
            <p className="mb-4 text-sm font-semibold uppercase tracking-[0.14em] text-amber-text">
              {t("eyebrow")}
            </p>
            <h1 className="text-5xl font-semibold leading-[1.08] text-ink sm:text-6xl lg:text-[4.25rem]">
              {t("heroTitle")}
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-8 text-ink-muted">
              {t("heroDescription")}
            </p>
            <ButtonLink href="#quick-start" className="mt-7">
              {t("heroCta")}
            </ButtonLink>
            <Card
              id="quick-start"
              className="mt-8 border-cream-dark bg-white p-5 shadow-md sm:p-6"
            >
              <h2 className="text-xl font-semibold text-ink">
                {t("quickForm.title")}
              </h2>
              <p className="mb-5 mt-1 text-sm leading-6 text-ink-muted">
                {t("quickForm.description")}
              </p>
              <QuickLeadForm locale={locale} />
            </Card>
          </div>
          <figure className="relative">
            <div className="relative aspect-[4/3] overflow-hidden rounded-[2rem] bg-petrol-pale shadow-xl">
              <Image
                src={unsplashPhotos.home}
                alt={t("images.homeAlt")}
                fill
                priority
                quality={75}
                sizes="(max-width: 1024px) 100vw, 48vw"
                className="object-cover"
              />
            </div>
            <figcaption className="mt-2 text-right text-xs text-ink-muted">
              {t("images.homeCredit")}
            </figcaption>
          </figure>
        </div>
      </Section>

      <section
        aria-label={facts("sectionLabel")}
        className="bg-petrol py-8 text-cream sm:py-10"
      >
        <Container>
          <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {trustFacts.map(({ icon: Icon, title, description }) => (
              <li key={title} className="flex items-start gap-3">
                <Icon
                  aria-hidden="true"
                  className="mt-0.5 size-6 shrink-0 text-amber"
                />
                <div>
                  <h2 className="font-semibold">{title}</h2>
                  <p className="mt-1 text-sm leading-6 text-cream/80">
                    {description}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <Section id="approach" className="bg-white">
        <div className="mb-10 max-w-2xl">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.14em] text-amber-text">
            {t("steps.eyebrow")}
          </p>
          <h2 className="text-4xl font-semibold leading-tight text-ink sm:text-5xl">
            {t("steps.title")}
          </h2>
          <p className="mt-4 text-lg leading-8 text-ink-muted">
            {t("steps.description")}
          </p>
        </div>
        <Stepper
          label={steps("sectionLabel")}
          steps={processSteps}
          currentStep={1}
          className="sm:grid-cols-2 lg:grid-cols-4"
        />
      </Section>

      <Section id="properties">
        <div className="grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:items-center lg:gap-16">
          <div>
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.14em] text-amber-text">
              {types("eyebrow")}
            </p>
            <h2 className="text-4xl font-semibold leading-tight text-ink sm:text-5xl">
              {types("title")}
            </h2>
            <p className="mt-4 max-w-xl text-lg leading-8 text-ink-muted">
              {types("description")}
            </p>
            <ul className="mt-8 grid gap-4 sm:grid-cols-2">
              {propertyTypes.map(({ icon: Icon, title, description }) => (
                <li key={title} className="flex items-start gap-3">
                  <Icon
                    aria-hidden="true"
                    className="mt-0.5 size-5 shrink-0 text-petrol"
                  />
                  <div>
                    <h3 className="font-semibold text-ink">{title}</h3>
                    <p className="mt-1 text-sm leading-6 text-ink-muted">
                      {description}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
          <figure>
            <div className="relative aspect-[5/4] overflow-hidden rounded-[2rem] bg-petrol-pale">
              <Image
                src={unsplashPhotos.apartments}
                alt={t("images.apartmentsAlt")}
                fill
                loading="lazy"
                quality={75}
                sizes="(max-width: 1024px) 100vw, 48vw"
                className="object-cover"
              />
            </div>
            <figcaption className="mt-2 text-right text-xs text-ink-muted">
              {t("images.apartmentsCredit")}
            </figcaption>
          </figure>
        </div>
      </Section>

      <Section className="bg-petrol-pale">
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <figure className="order-2 lg:order-1">
            <div className="relative aspect-[5/4] overflow-hidden rounded-[2rem] bg-cream-dark">
              <Image
                src={unsplashPhotos.tenants}
                alt={t("images.tenantsAlt")}
                fill
                loading="lazy"
                quality={75}
                sizes="(max-width: 1024px) 100vw, 48vw"
                className="object-cover"
              />
            </div>
            <figcaption className="mt-2 text-xs text-ink-muted">
              {t("images.tenantsCredit")}
            </figcaption>
          </figure>
          <div className="order-1 lg:order-2">
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.14em] text-amber-text">
              {t("benefits.eyebrow")}
            </p>
            <h2 className="text-4xl font-semibold leading-tight text-ink sm:text-5xl">
              {t("benefits.title")}
            </h2>
            <p className="mt-4 text-lg leading-8 text-ink-muted">
              {t("benefits.description")}
            </p>
            <ul className="mt-7 flex flex-col gap-4">
              {ownerBenefits.map((benefit) => (
                <li
                  key={benefit}
                  className="flex items-start gap-3 text-lg text-ink"
                >
                  <KeyRound
                    aria-hidden="true"
                    className="mt-1 size-5 shrink-0 text-petrol"
                  />
                  <span>{benefit}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      <Section className="bg-white">
        <div className="mx-auto max-w-3xl text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.14em] text-amber-text">
            {testimonials("eyebrow")}
          </p>
          <h2 className="text-4xl font-semibold text-ink sm:text-5xl">
            {testimonials("title")}
          </h2>
          <p className="mt-4 text-sm font-medium text-amber-text">
            {testimonials("fictionalNotice")}
          </p>
        </div>
        <div className="mt-10 grid gap-5 md:grid-cols-2">
          {testimonialKeys.map((key) => (
            <Card key={key} className="h-full bg-cream">
              <p className="text-lg leading-8 text-ink">
                “{testimonials(`${key}.quote`)}”
              </p>
              <p className="mt-6 text-sm font-semibold text-ink-muted">
                {testimonials(`${key}.attribution`)}
              </p>
            </Card>
          ))}
        </div>
      </Section>

      <Section>
        <div className="mx-auto max-w-3xl">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.14em] text-amber-text">
            {faq("eyebrow")}
          </p>
          <h2 className="mb-7 text-4xl font-semibold text-ink sm:text-5xl">
            {faq("title")}
          </h2>
          <div>
            {questions.map(({ question, answer }) => (
              <Accordion key={question} title={question}>
                {answer}
              </Accordion>
            ))}
          </div>
        </div>
      </Section>

      <Section id="contact" className="bg-petrol py-14 text-cream sm:py-20">
        <div className="grid items-center gap-8 md:grid-cols-[1fr_auto]">
          <div>
            <h2 className="max-w-3xl text-4xl font-semibold leading-tight text-cream sm:text-5xl">
              {t("finalCta.title")}
            </h2>
            <p className="mt-4 max-w-2xl text-lg leading-8 text-cream/85">
              {t("finalCta.description")}
            </p>
          </div>
          <ButtonLink href="/contact" variant="secondary">
            {t("finalCta.button")}
          </ButtonLink>
        </div>
      </Section>
    </main>
  );
}
