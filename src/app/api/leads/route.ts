import { NextResponse } from "next/server";
import {
  getLeadCopy,
  createLeadSchema,
  type LeadLocale,
} from "@/lib/lead-schema";
import { getClientIp, hashIpAddress } from "@/lib/ip-hash";
import { prisma } from "@/lib/prisma";
import { buildLeadEmails } from "@/lib/email-templates";
import { getMailer } from "@/lib/mailer";

export const runtime = "nodejs";

const MINIMUM_FORM_TIME_MS = 2500;
const RATE_LIMIT_WINDOW_MS = 60 * 60 * 1000;
const MAX_LEADS_PER_WINDOW = 5;

function getRequestedLocale(value: unknown): LeadLocale {
  return value === "EN" ? "EN" : "NL";
}

function jsonError(error: string, status: number, fieldErrors?: unknown) {
  return NextResponse.json({ error, fieldErrors }, { status });
}

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return jsonError(getLeadCopy("NL").api.invalid, 400);
  }

  const rawLocale =
    typeof body === "object" && body !== null && "locale" in body
      ? body.locale
      : undefined;
  const locale = getRequestedLocale(rawLocale);
  const copy = getLeadCopy(locale);
  const parsed = createLeadSchema(locale).safeParse(body);

  if (!parsed.success) {
    return jsonError(copy.api.invalid, 422, parsed.error.flatten().fieldErrors);
  }

  const data = parsed.data;
  if (data.website.length > 0) {
    return jsonError(copy.api.spam, 400);
  }

  const now = Date.now();
  if (
    now - data.formStartedAt < MINIMUM_FORM_TIME_MS ||
    data.formStartedAt > now + 1000
  ) {
    return jsonError(copy.api.spam, 400);
  }

  const salt = process.env.IP_HASH_SALT;
  if (!salt) {
    console.error(
      "Lead submission unavailable: IP_HASH_SALT is not configured.",
    );
    return jsonError(copy.api.serverError, 500);
  }

  const ipHash = hashIpAddress(getClientIp(request), salt);
  const createdAt = new Date(now);
  const rateLimitSince = new Date(now - RATE_LIMIT_WINDOW_MS);

  try {
    const recentLeadCount = await prisma.lead.count({
      where: {
        ipHash,
        createdAt: { gte: rateLimitSince },
      },
    });

    if (recentLeadCount >= MAX_LEADS_PER_WINDOW) {
      return jsonError(copy.api.rateLimit, 429);
    }

    const lead = await prisma.lead.create({
      data: {
        locale: data.locale,
        address: data.address,
        postcode: data.postcode,
        city: data.city,
        propertyType: data.propertyType,
        units: data.units,
        isRented: data.isRented,
        sizeM2: data.sizeM2,
        monthlyRent: data.monthlyRent,
        notes: data.notes,
        name: data.name,
        email: data.email,
        phone: data.phone,
        contactTime: data.contactTime,
        consent: data.consent,
        consentAt: createdAt,
        sourcePage: data.sourcePage,
        utmSource: data.utmSource,
        utmMedium: data.utmMedium,
        utmCampaign: data.utmCampaign,
        ipHash,
        createdAt,
      },
    });

    try {
      const from = process.env.MAIL_FROM;
      const teamAddress = process.env.MAIL_TO_TEAM;
      if (!from || !teamAddress) {
        throw new Error("MAIL_FROM and MAIL_TO_TEAM must be configured.");
      }

      const emails = buildLeadEmails(lead);
      const results = await Promise.allSettled([
        getMailer().sendMail({ from, to: teamAddress, ...emails.team }),
        getMailer().sendMail({ from, to: lead.email, ...emails.owner }),
      ]);
      const failures = results.filter(
        (result): result is PromiseRejectedResult =>
          result.status === "rejected",
      );
      if (failures.length > 0) {
        throw new AggregateError(
          failures.map((failure) => failure.reason),
          "One or more lead emails failed.",
        );
      }
    } catch (error) {
      console.error("Lead email delivery failed after the lead was saved.", {
        leadId: lead.id,
        error,
      });
    }

    return NextResponse.json({ success: true }, { status: 201 });
  } catch (error) {
    console.error("Lead persistence failed.", { error });
    return jsonError(copy.api.serverError, 500);
  }
}
