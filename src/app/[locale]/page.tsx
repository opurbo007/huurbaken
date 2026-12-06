import { useTranslations } from "next-intl";
import { Link } from "@/i18n/routing";

export default function HomePage() {
  const t = useTranslations("home");

  return (
    <main className="mx-auto flex min-h-screen w-full max-w-5xl flex-col px-6 py-8 sm:py-12">
      <header className="flex items-center justify-between">
        <p className="font-medium text-petrol">Huurbaken</p>
        <nav
          aria-label={t("languageNavigation")}
          className="flex gap-3 text-sm"
        >
          <Link href="/" locale="nl" hrefLang="nl" lang="nl">
            Nederlands
          </Link>
          <Link href="/" locale="en" hrefLang="en" lang="en">
            English
          </Link>
        </nav>
      </header>
      <section className="flex flex-1 flex-col justify-center gap-6 py-16">
        <h1 className="max-w-3xl text-5xl font-semibold text-ink sm:text-6xl">
          {t("title")}
        </h1>
        <p className="max-w-2xl text-lg leading-8 text-ink-muted">
          {t("description")}
        </p>
      </section>
    </main>
  );
}
