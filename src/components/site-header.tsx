import Image from "next/image";
import { Link } from "@/i18n/routing";
import { useTranslations } from "next-intl";
import { ButtonLink } from "@/components/button";
import { Container } from "@/components/container";
import { LanguageSwitcher } from "@/components/language-switcher";
import { MobileMenu } from "@/components/mobile-menu";

export function SiteHeader() {
  const header = useTranslations("header");
  const nav = useTranslations("navigation");
  const accessibility = useTranslations("accessibility");

  return (
    <header className="sticky top-0 z-40 border-b border-cream-dark/80 bg-cream/95 backdrop-blur supports-[backdrop-filter]:bg-cream/90">
      <Container className="flex min-h-16 items-center justify-between gap-5 py-2 sm:min-h-20">
        <Link
          href="/"
          aria-label={accessibility("homeLink")}
          className="inline-flex min-h-11 shrink-0 items-center"
        >
          <Image
            src="/brand/logo-full.svg"
            alt={accessibility("brandLogo")}
            width={180}
            height={40}
            priority
          />
        </Link>
        <nav
          aria-label={nav("label")}
          className="hidden items-center gap-1 lg:flex"
        >
          <Link
            href="/"
            className="flex min-h-11 items-center rounded px-3 text-sm font-medium text-ink hover:bg-petrol-pale"
          >
            {nav("home")}
          </Link>
          <Link
            href="/how-it-works"
            className="flex min-h-11 items-center rounded px-3 text-sm font-medium text-ink hover:bg-petrol-pale"
          >
            {nav("approach")}
          </Link>
          <Link
            href="/about"
            className="flex min-h-11 items-center rounded px-3 text-sm font-medium text-ink hover:bg-petrol-pale"
          >
            {nav("about")}
          </Link>
          <Link
            href="/faq"
            className="flex min-h-11 items-center rounded px-3 text-sm font-medium text-ink hover:bg-petrol-pale"
          >
            {nav("faq")}
          </Link>
          <Link
            href="/contact"
            className="flex min-h-11 items-center rounded px-3 text-sm font-medium text-ink hover:bg-petrol-pale"
          >
            {nav("contact")}
          </Link>
        </nav>
        <div className="hidden items-center gap-3 lg:flex">
          <LanguageSwitcher />
          <ButtonLink href="/#contact">{header("cta")}</ButtonLink>
        </div>
        <MobileMenu />
      </Container>
    </header>
  );
}
