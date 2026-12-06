"use client";

import { useTranslations } from "next-intl";

export default function GlobalError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  const t = useTranslations("systemPages.error");
  return (
    <html>
      <body className="min-h-screen bg-cream p-8 text-center text-ink">
        <main className="mx-auto flex min-h-[80vh] max-w-xl flex-col items-center justify-center">
          <h1 className="text-3xl font-semibold">{t("title")}</h1>
          <p className="mt-4 leading-7">{t("description")}</p>
          <button
            className="mt-8 min-h-11 rounded-lg bg-petrol px-5 font-semibold text-cream"
            onClick={reset}
          >
            {t("retry")}
          </button>
        </main>
      </body>
    </html>
  );
}
