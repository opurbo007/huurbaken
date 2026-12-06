import en from "@/messages/en.json";
import nl from "@/messages/nl.json";
import { z } from "zod";

export const LEAD_LOCALES = ["NL", "EN"] as const;
export const LEAD_PROPERTY_TYPES = [
  "SINGLE_FAMILY",
  "APARTMENT_BUILDING",
  "MIXED_USE",
  "PORTFOLIO",
] as const;
export const LEAD_CONTACT_TIMES = [
  "MORNING",
  "AFTERNOON",
  "EVENING",
  "ANYTIME",
] as const;

export type LeadLocale = (typeof LEAD_LOCALES)[number];
export type LeadPropertyType = (typeof LEAD_PROPERTY_TYPES)[number];
export type LeadContactTime = (typeof LEAD_CONTACT_TIMES)[number];

const copy = {
  NL: nl.leadForm,
  EN: en.leadForm,
} satisfies Record<LeadLocale, typeof en.leadForm>;

export function getLeadCopy(locale: LeadLocale) {
  return copy[locale];
}

const optionalInteger = (
  invalidMessage: string,
  min: number,
  minimumMessage: string,
) =>
  z
    .string()
    .trim()
    .refine((entry) => entry === "" || /^\d+$/.test(entry), invalidMessage)
    .transform((entry) => (entry === "" ? undefined : Number(entry)))
    .refine(
      (entry) => entry === undefined || Number.isSafeInteger(entry),
      invalidMessage,
    )
    .refine((entry) => entry === undefined || entry >= min, minimumMessage);

export function createLeadSchema(locale: LeadLocale) {
  const t = copy[locale].validation;

  return z.object({
    locale: z.enum(LEAD_LOCALES, { error: t.locale }),
    address: z.string().trim().min(4, t.address).max(240, t.address),
    postcode: z.string().trim().min(3, t.postcode).max(20, t.postcode),
    city: z.string().trim().min(2, t.city).max(120, t.city),
    propertyType: z
      .enum(["", ...LEAD_PROPERTY_TYPES], { error: t.propertyType })
      .refine((value) => value !== "", t.propertyType)
      .transform((value) => value as LeadPropertyType),
    units: z
      .string()
      .trim()
      .min(1, t.units)
      .regex(/^\d+$/, t.unitsInvalid)
      .transform(Number)
      .refine(Number.isSafeInteger, t.unitsInvalid)
      .refine((value) => value >= 1 && value <= 100000, t.unitsRange),
    isRented: z
      .enum(["", "YES", "NO"], { error: t.isRented })
      .refine((value) => value !== "", t.isRented)
      .transform((value) => value === "YES"),
    sizeM2: optionalInteger(t.numberInvalid, 1, t.sizeRange),
    monthlyRent: optionalInteger(t.numberInvalid, 0, t.rentRange),
    notes: z
      .string()
      .trim()
      .max(2000, t.notes)
      .transform((value) => value || undefined),
    name: z.string().trim().min(2, t.name).max(160, t.name),
    email: z
      .string()
      .trim()
      .email(t.email)
      .max(254, t.email)
      .transform((value) => value.toLowerCase()),
    phone: z.string().trim().min(6, t.phone).max(40, t.phone),
    contactTime: z
      .enum(["", ...LEAD_CONTACT_TIMES], { error: t.contactTime })
      .refine((value) => value !== "", t.contactTime)
      .transform((value) => value as LeadContactTime),
    consent: z.boolean().refine((value) => value, t.consent),
    sourcePage: z
      .string()
      .trim()
      .max(500, t.utm)
      .transform((value) => value || undefined),
    utmSource: z
      .string()
      .trim()
      .max(200, t.utm)
      .transform((value) => value || undefined),
    utmMedium: z
      .string()
      .trim()
      .max(200, t.utm)
      .transform((value) => value || undefined),
    utmCampaign: z
      .string()
      .trim()
      .max(200, t.utm)
      .transform((value) => value || undefined),
    website: z.string().max(200),
    formStartedAt: z.number().int().positive(t.formStartedAt),
  });
}

export type LeadFormInput = z.input<ReturnType<typeof createLeadSchema>>;
export type LeadSubmission = z.output<ReturnType<typeof createLeadSchema>>;
