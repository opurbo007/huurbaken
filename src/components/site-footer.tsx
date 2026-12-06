import Image from "next/image";
import { Link } from "@/i18n/routing";
import { useTranslations } from "next-intl";
import { Container } from "@/components/container";
import { LanguageSwitcher } from "@/components/language-switcher";

export function SiteFooter() {
  const t = useTranslations("footer");
  const accessibility = useTranslations("accessibility");

  return (
    <footer className="bg-petrol py-12 text-cream sm:py-16">
      <Container>
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[2fr_1fr_1fr]">
          <div className="flex flex-col items-start gap-4">
            <Link
              href="/"
              aria-label={accessibility("homeLink")}
              className="inline-flex min-h-11 items-center"
            >
              <Image
                src="/brand/logo-white.svg"
                alt={accessibility("brandLogo")}
                width={180}
                height={40}
              />
            </Link>
            <p className="font-semibold">{t("companyName")}</p>
            <p>{t("location")}</p>
            <p className="max-w-md text-sm leading-6 text-cream/80">
              {t("fictionalNotice")}
            </p>
          </div>
          <div>
            <h2 className="font-heading text-lg font-semibold">
              {t("companyHeading")}
            </h2>
            <nav
              aria-label={t("companyLinksLabel")}
              className="mt-3 flex flex-col"
            >
              <Link
                href="/how-it-works"
                className="flex min-h-11 items-center underline-offset-4 hover:underline"
              >
                {t("approachLink")}
              </Link>
              <Link
                href="/contact"
                className="flex min-h-11 items-center underline-offset-4 hover:underline"
              >
                {t("contactLink")}
              </Link>
              <Link
                href="/about"
                className="flex min-h-11 items-center underline-offset-4 hover:underline"
              >
                {t("aboutLink")}
              </Link>
              <Link
                href="/faq"
                className="flex min-h-11 items-center underline-offset-4 hover:underline"
              >
                {t("faqLink")}
              </Link>
            </nav>
          </div>
          <div>
            <h2 className="font-heading text-lg font-semibold">
              {t("legalHeading")}
            </h2>
            <nav
              aria-label={t("legalLinksLabel")}
              className="mt-3 flex flex-col"
            >
              <Link
                href="/impressum"
                className="flex min-h-11 items-center underline-offset-4 hover:underline"
              >
                {t("legalNoticeLink")}
              </Link>
              <Link
                href="/privacy"
                className="flex min-h-11 items-center underline-offset-4 hover:underline"
              >
                {t("privacyLink")}
              </Link>
              <Link
                href="/terms"
                className="flex min-h-11 items-center underline-offset-4 hover:underline"
              >
                {t("termsLink")}
              </Link>
            </nav>
          </div>
        </div>
        <div className="mt-10 flex flex-col gap-4 border-t border-cream/20 pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-cream/80">{t("copyright")}</p>
          <LanguageSwitcher inverse />
        </div>
      </Container>
    </footer>
  );
}
