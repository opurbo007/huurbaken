"use client";

import { useEffect, useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useLocale, useTranslations } from "next-intl";
import { useForm, useWatch } from "react-hook-form";
import { Button } from "@/components/button";
import { Card } from "@/components/card";
import { Checkbox, Input, Select, Textarea } from "@/components/form-fields";
import { AddressAutocomplete } from "@/components/address-autocomplete";
import { Stepper } from "@/components/stepper";
import { useRouter } from "@/i18n/routing";
import {
  createLeadSchema,
  getLeadCopy,
  type LeadFormInput,
  type LeadLocale,
  type LeadSubmission,
} from "@/lib/lead-schema";
import { LEAD_DRAFT_STORAGE_KEY } from "@/lib/lead-draft";

const stepFields = [
  ["address", "postcode", "city", "propertyType", "units", "isRented"],
  ["sizeM2", "monthlyRent", "notes"],
  ["name", "email", "phone", "contactTime", "consent"],
] as const satisfies readonly (readonly (keyof LeadFormInput)[])[];

const serverValidatedFields = [
  "address",
  "postcode",
  "city",
  "propertyType",
  "units",
  "isRented",
  "sizeM2",
  "monthlyRent",
  "notes",
  "name",
  "email",
  "phone",
  "contactTime",
  "consent",
] as const satisfies readonly (keyof LeadFormInput)[];

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

function readString(value: unknown): string | undefined {
  return typeof value === "string" ? value : undefined;
}

export function ContactRequestForm() {
  const locale = useLocale();
  const leadLocale: LeadLocale = locale === "nl" ? "NL" : "EN";
  const t = useTranslations("leadForm");
  const copy = getLeadCopy(leadLocale);
  const router = useRouter();
  const schema = createLeadSchema(leadLocale);
  const [step, setStep] = useState(1);
  const [apiError, setApiError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    control,
    getValues,
    setError,
    setValue,
    clearErrors,
    trigger,
    formState: { errors, isSubmitting },
  } = useForm<LeadFormInput, undefined, LeadSubmission>({
    resolver: zodResolver(schema),
    shouldUnregister: false,
    defaultValues: {
      locale: leadLocale,
      address: "",
      postcode: "",
      city: "",
      propertyType: "",
      units: "",
      isRented: "",
      sizeM2: "",
      monthlyRent: "",
      notes: "",
      name: "",
      email: "",
      phone: "",
      contactTime: "",
      consent: false,
      sourcePage: `/${locale}/contact`,
      utmSource: "",
      utmMedium: "",
      utmCampaign: "",
      website: "",
      formStartedAt: 0,
    },
  });
  const addressValue = useWatch({ control, name: "address" });

  useEffect(() => {
    setValue("formStartedAt", Date.now());

    let draft: Record<string, unknown> = {};
    const stored = sessionStorage.getItem(LEAD_DRAFT_STORAGE_KEY);
    if (stored) {
      try {
        const parsed: unknown = JSON.parse(stored);
        if (isRecord(parsed)) draft = parsed;
      } catch {
        // Ignore an invalid quick-start draft.
      } finally {
        sessionStorage.removeItem(LEAD_DRAFT_STORAGE_KEY);
      }
    }

    const sourcePage = readString(draft.sourcePage) ?? window.location.pathname;

    setValue("sourcePage", sourcePage);
    setValue("utmSource", "");
    setValue("utmMedium", "");
    setValue("utmCampaign", "");

    const address = readString(draft.address);
    const phone = readString(draft.phone);
    if (address) setValue("address", address);
    if (phone) setValue("phone", phone);
  }, [locale, setValue]);

  const stepLabels = [
    { label: t("steps.property") },
    { label: t("steps.details") },
    { label: t("steps.contact") },
  ];

  async function goNext() {
    const valid = await trigger(stepFields[step - 1], { shouldFocus: true });
    if (valid) {
      // Zod evaluates every step; clear hidden-field errors before continuing.
      clearErrors();
      setApiError(null);
      setStep((current) => Math.min(current + 1, 3));
    }
  }

  function goBack() {
    setApiError(null);
    setStep((current) => Math.max(current - 1, 1));
  }

  async function submitLead() {
    setApiError(null);

    try {
      const values = getValues();
      const response = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...values, locale: leadLocale }),
      });
      const result: unknown = await response.json();

      if (!response.ok) {
        if (isRecord(result)) {
          if (isRecord(result.fieldErrors)) {
            for (const field of serverValidatedFields) {
              const messages = result.fieldErrors[field];
              if (Array.isArray(messages) && typeof messages[0] === "string") {
                setError(field, { type: "server", message: messages[0] });
              }
            }
          }
          setApiError(readString(result.error) ?? copy.api.invalid);
        } else {
          setApiError(copy.api.invalid);
        }
        return;
      }

      sessionStorage.removeItem(LEAD_DRAFT_STORAGE_KEY);
      router.push("/thank-you", { locale });
    } catch {
      setApiError(copy.api.serverError);
    }
  }

  const field = useTranslations("leadForm.fields");

  return (
    <Card className="mx-auto max-w-3xl p-5 sm:p-8">
      <p className="mb-6 text-sm leading-6 text-ink-muted">{t("intro")}</p>
      <Stepper
        label={t("progressLabel")}
        steps={stepLabels}
        currentStep={step}
        className="mb-6"
      />
      <p aria-live="polite" className="mb-5 text-sm font-medium text-petrol">
        {t("progress", { current: step, total: 3 })}
      </p>
      <form
        noValidate
        onSubmit={handleSubmit(() => submitLead())}
        className="flex flex-col gap-6"
      >
        <input
          type="hidden"
          {...register("locale")}
          value={leadLocale}
          readOnly
        />
        <input type="hidden" {...register("sourcePage")} readOnly />
        <input type="hidden" {...register("utmSource")} readOnly />
        <input type="hidden" {...register("utmMedium")} readOnly />
        <input type="hidden" {...register("utmCampaign")} readOnly />
        <div aria-hidden="true" className="sr-only">
          <label htmlFor="lead-website">{t("honeypotLabel")}</label>
          <input
            id="lead-website"
            type="text"
            tabIndex={-1}
            autoComplete="off"
            {...register("website")}
          />
        </div>

        <section hidden={step !== 1} aria-labelledby="lead-property-heading">
          <h2
            id="lead-property-heading"
            className="mb-5 text-2xl font-semibold text-ink"
          >
            {t("steps.property")}
          </h2>
          <div className="grid gap-5 sm:grid-cols-2">
            <AddressAutocomplete
              label={field("address.label")}
              hint={field("address.hint")}
              registration={register("address")}
              value={addressValue}
              setValue={setValue}
              error={errors.address?.message}
            />
            <Input
              label={field("postcode.label")}
              autoComplete="postal-code"
              {...register("postcode")}
              error={errors.postcode?.message}
            />
            <Input
              label={field("city.label")}
              autoComplete="address-level2"
              {...register("city")}
              error={errors.city?.message}
            />
            <Select
              label={field("propertyType.label")}
              {...register("propertyType")}
              error={errors.propertyType?.message}
            >
              <option value="">{field("propertyType.placeholder")}</option>
              <option value="SINGLE_FAMILY">
                {field("propertyType.singleFamily")}
              </option>
              <option value="APARTMENT_BUILDING">
                {field("propertyType.apartmentBuilding")}
              </option>
              <option value="MIXED_USE">
                {field("propertyType.mixedUse")}
              </option>
              <option value="PORTFOLIO">
                {field("propertyType.portfolio")}
              </option>
            </Select>
            <Input
              label={field("units.label")}
              hint={field("units.hint")}
              type="text"
              inputMode="numeric"
              pattern="[0-9]*"
              {...register("units")}
              error={errors.units?.message}
            />
            <Select
              label={field("isRented.label")}
              {...register("isRented")}
              error={errors.isRented?.message}
            >
              <option value="">{field("isRented.placeholder")}</option>
              <option value="YES">{field("isRented.yes")}</option>
              <option value="NO">{field("isRented.no")}</option>
            </Select>
          </div>
        </section>

        <section hidden={step !== 2} aria-labelledby="lead-details-heading">
          <h2
            id="lead-details-heading"
            className="mb-5 text-2xl font-semibold text-ink"
          >
            {t("steps.details")}
          </h2>
          <div className="flex flex-col gap-5">
            <Input
              label={field("sizeM2.label")}
              hint={field("sizeM2.hint")}
              type="text"
              inputMode="numeric"
              pattern="[0-9]*"
              {...register("sizeM2")}
              error={errors.sizeM2?.message}
            />
            <Input
              label={field("monthlyRent.label")}
              hint={field("monthlyRent.hint")}
              type="text"
              inputMode="numeric"
              pattern="[0-9]*"
              {...register("monthlyRent")}
              error={errors.monthlyRent?.message}
            />
            <Textarea
              label={field("notes.label")}
              hint={field("notes.hint")}
              maxLength={2000}
              {...register("notes")}
              error={errors.notes?.message}
            />
          </div>
        </section>

        <section hidden={step !== 3} aria-labelledby="lead-contact-heading">
          <h2
            id="lead-contact-heading"
            className="mb-5 text-2xl font-semibold text-ink"
          >
            {t("steps.contact")}
          </h2>
          <div className="flex flex-col gap-5">
            <Input
              label={field("name.label")}
              autoComplete="name"
              {...register("name")}
              error={errors.name?.message}
            />
            <Input
              label={field("email.label")}
              type="email"
              inputMode="email"
              autoComplete="email"
              {...register("email")}
              error={errors.email?.message}
            />
            <Input
              label={field("phone.label")}
              type="tel"
              inputMode="tel"
              autoComplete="tel"
              {...register("phone")}
              error={errors.phone?.message}
            />
            <Select
              label={field("contactTime.label")}
              {...register("contactTime")}
              error={errors.contactTime?.message}
            >
              <option value="">{field("contactTime.placeholder")}</option>
              <option value="MORNING">{field("contactTime.morning")}</option>
              <option value="AFTERNOON">
                {field("contactTime.afternoon")}
              </option>
              <option value="EVENING">{field("contactTime.evening")}</option>
              <option value="ANYTIME">{field("contactTime.anytime")}</option>
            </Select>
            <Checkbox
              label={field("consent.label")}
              {...register("consent")}
              error={errors.consent?.message}
            />
          </div>
        </section>

        {apiError ? (
          <p role="alert" className="rounded-lg bg-error-pale p-4 text-error">
            {apiError}
          </p>
        ) : null}

        <div className="flex flex-col-reverse gap-3 border-t border-cream-dark pt-5 sm:flex-row sm:justify-between">
          <Button
            type="button"
            variant="outline"
            onClick={goBack}
            disabled={step === 1 || isSubmitting}
          >
            {t("buttons.back")}
          </Button>
          {step < 3 ? (
            <Button type="button" onClick={goNext} disabled={isSubmitting}>
              {t("buttons.next")}
            </Button>
          ) : (
            <Button type="submit" disabled={isSubmitting}>
              {isSubmitting ? t("buttons.submitting") : t("buttons.submit")}
            </Button>
          )}
        </div>
      </form>
    </Card>
  );
}
