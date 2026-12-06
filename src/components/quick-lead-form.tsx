"use client";

import type { FormEvent } from "react";
import { useTranslations } from "next-intl";
import { useRouter } from "@/i18n/routing";
import { Button } from "@/components/button";
import { Input } from "@/components/form-fields";
import { LEAD_DRAFT_STORAGE_KEY } from "@/lib/lead-draft";
import type { Locale } from "@/i18n/routing";

export function QuickLeadForm({ locale }: { locale: Locale }) {
  const t = useTranslations("homePage.quickForm");
  const router = useRouter();

  function continueToDetails(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const address = String(formData.get("address") ?? "");
    const phone = String(formData.get("phone") ?? "");

    sessionStorage.setItem(
      LEAD_DRAFT_STORAGE_KEY,
      JSON.stringify({
        address,
        phone,
        sourcePage: window.location.pathname,
        utmSource: "",
        utmMedium: "",
        utmCampaign: "",
      }),
    );
    router.push("/contact", { locale });
  }

  return (
    <form onSubmit={continueToDetails} className="grid gap-4 sm:grid-cols-2">
      <Input
        label={t("addressLabel")}
        name="address"
        type="text"
        autoComplete="street-address"
        required
      />
      <Input
        label={t("phoneLabel")}
        name="phone"
        type="tel"
        autoComplete="tel"
        required
      />
      <Button type="submit" className="sm:col-span-2">
        {t("submit")}
      </Button>
    </form>
  );
}
