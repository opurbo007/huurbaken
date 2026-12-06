"use client";

import { Suspense } from "react";
import { useLocale, useTranslations } from "next-intl";
import { useSearchParams } from "next/navigation";
import { Link, usePathname } from "@/i18n/routing";
import { routing } from "@/i18n/routing";

type LanguageSwitcherProps = {
  inverse?: boolean;
  onNavigate?: () => void;
};

function LanguageLinks({ inverse, onNavigate }: LanguageSwitcherProps) {
  const locale = useLocale();
  const t = useTranslations("languageSwitcher");
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const query = searchParams.toString();
  const href = query ? `${pathname}?${query}` : pathname;

  return (
    <nav aria-label={t("label")} className="flex gap-1 text-sm">
      {routing.locales.map((targetLocale) => (
        <Link
          key={targetLocale}
          href={href}
          locale={targetLocale}
          hrefLang={targetLocale}
          lang={targetLocale}
          aria-label={t(targetLocale)}
          aria-current={locale === targetLocale ? "page" : undefined}
          onClick={onNavigate}
          className={`inline-flex min-h-11 min-w-11 items-center justify-center rounded px-2 py-1 font-medium underline-offset-4 hover:underline ${inverse ? "text-cream" : "text-petrol"}`}
        >
          {t(`${targetLocale}Short`)}
        </Link>
      ))}
    </nav>
  );
}

export function LanguageSwitcher(props: LanguageSwitcherProps) {
  return (
    <Suspense fallback={null}>
      <LanguageLinks {...props} />
    </Suspense>
  );
}
