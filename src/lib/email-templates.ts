import type { Lead } from "@prisma/client";

type LeadEmailContent = {
  subject: string;
  html: string;
  text: string;
};

type LeadEmails = {
  team: LeadEmailContent;
  owner: LeadEmailContent;
};

const propertyTypeLabels = {
  NL: {
    SINGLE_FAMILY: "Eengezinswoning",
    APARTMENT_BUILDING: "Appartementen of woongebouw",
    MIXED_USE: "Wonen en bedrijfsruimte",
    PORTFOLIO: "Portefeuille met meerdere panden",
  },
  EN: {
    SINGLE_FAMILY: "Single-family home",
    APARTMENT_BUILDING: "Apartment building",
    MIXED_USE: "Homes and commercial space",
    PORTFOLIO: "Portfolio of properties",
  },
} as const;

const contactTimeLabels = {
  NL: {
    MORNING: "Ochtend",
    AFTERNOON: "Middag",
    EVENING: "Avond",
    ANYTIME: "Geen voorkeur",
  },
  EN: {
    MORNING: "Morning",
    AFTERNOON: "Afternoon",
    EVENING: "Evening",
    ANYTIME: "No preference",
  },
} as const;

function escapeHtml(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function display(value: string | number | boolean | Date | null): string {
  if (value === null) return "—";
  if (value instanceof Date) return value.toISOString();
  if (typeof value === "boolean") return value ? "Yes" : "No";
  return String(value);
}

function teamRows(lead: Lead): Array<[string, string]> {
  const locale = lead.locale;
  const isDutch = locale === "NL";
  const labels = isDutch
    ? {
        id: "Lead-ID",
        locale: "Taal",
        address: "Adres",
        postcode: "Postcode",
        city: "Plaats",
        propertyType: "Type pand",
        units: "Aantal units",
        isRented: "Verhuurd",
        sizeM2: "Oppervlakte (m²)",
        monthlyRent: "Maandhuur (€)",
        notes: "Opmerkingen",
        name: "Naam",
        email: "E-mail",
        phone: "Telefoon",
        contactTime: "Belmoment",
        consent: "Toestemming",
        consentAt: "Toestemming gegeven op",
        sourcePage: "Bronpagina",
        utmSource: "UTM-bron",
        utmMedium: "UTM-medium",
        utmCampaign: "UTM-campagne",
        ipHash: "IP-hash",
        createdAt: "Ontvangen op",
      }
    : {
        id: "Lead ID",
        locale: "Locale",
        address: "Address",
        postcode: "Postcode",
        city: "City",
        propertyType: "Property type",
        units: "Units",
        isRented: "Currently rented",
        sizeM2: "Size (m²)",
        monthlyRent: "Monthly rent (€)",
        notes: "Notes",
        name: "Name",
        email: "Email",
        phone: "Phone",
        contactTime: "Preferred contact time",
        consent: "Consent",
        consentAt: "Consent given at",
        sourcePage: "Source page",
        utmSource: "UTM source",
        utmMedium: "UTM medium",
        utmCampaign: "UTM campaign",
        ipHash: "IP hash",
        createdAt: "Received at",
      };

  return [
    [labels.id, lead.id],
    [labels.locale, lead.locale],
    [labels.address, lead.address],
    [labels.postcode, lead.postcode],
    [labels.city, lead.city],
    [labels.propertyType, propertyTypeLabels[locale][lead.propertyType]],
    [labels.units, display(lead.units)],
    [labels.isRented, display(lead.isRented)],
    [labels.sizeM2, display(lead.sizeM2)],
    [labels.monthlyRent, display(lead.monthlyRent)],
    [labels.notes, display(lead.notes)],
    [labels.name, lead.name],
    [labels.email, lead.email],
    [labels.phone, lead.phone],
    [labels.contactTime, contactTimeLabels[locale][lead.contactTime]],
    [labels.consent, display(lead.consent)],
    [labels.consentAt, display(lead.consentAt)],
    [labels.sourcePage, display(lead.sourcePage)],
    [labels.utmSource, display(lead.utmSource)],
    [labels.utmMedium, display(lead.utmMedium)],
    [labels.utmCampaign, display(lead.utmCampaign)],
    [labels.ipHash, display(lead.ipHash)],
    [labels.createdAt, display(lead.createdAt)],
  ];
}

function buildTeamEmail(lead: Lead): LeadEmailContent {
  const isDutch = lead.locale === "NL";
  const rows = teamRows(lead);
  const htmlRows = rows
    .map(
      ([label, value]) =>
        `<tr><th align="left" valign="top" style="padding:10px 12px;border-bottom:1px solid #e9e1d5;color:#46535c;font-size:13px">${escapeHtml(label)}</th><td valign="top" style="padding:10px 12px;border-bottom:1px solid #e9e1d5;color:#14202b;font-size:14px;white-space:pre-wrap;overflow-wrap:anywhere">${escapeHtml(value)}</td></tr>`,
    )
    .join("");
  const textRows = rows
    .map(([label, value]) => `${label}: ${value}`)
    .join("\n");

  return {
    subject: isDutch ? "Nieuwe Huurbaken-aanvraag" : "New Huurbaken lead",
    html: `<!doctype html><html lang="${isDutch ? "nl" : "en"}"><body style="margin:0;padding:24px;background:#f7f3ec;font-family:Arial,sans-serif;color:#14202b"><table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:720px;margin:0 auto;background:#fff;border-collapse:collapse"><tr><td style="padding:24px;background:#0b3c49;color:#fff;font-size:20px;font-weight:bold">${isDutch ? "Nieuwe eigenaar-aanvraag" : "New owner enquiry"}</td></tr>${htmlRows}</table></body></html>`,
    text: `${isDutch ? "Nieuwe eigenaar-aanvraag" : "New owner enquiry"}\n\n${textRows}`,
  };
}

function buildOwnerEmail(lead: Lead): LeadEmailContent {
  const isDutch = lead.locale === "NL";
  const name = escapeHtml(lead.name);
  const steps = isDutch
    ? [
        "We bekijken de gegevens die u heeft gedeeld.",
        "We bellen u binnen één werkdag op het gekozen moment als dat lukt.",
        "U bepaalt zelf of u daarna verder wilt praten.",
      ]
    : [
        "We’ll review the details you shared.",
        "We’ll call within one business day, aiming for your preferred time.",
        "You decide whether you’d like to take the conversation further.",
      ];
  const heading = isDutch
    ? "We hebben uw aanvraag ontvangen"
    : "We’ve received your enquiry";
  const next = isDutch ? "Wat gebeurt er nu?" : "What happens next?";
  const greeting = isDutch ? `Beste ${name},` : `Hello ${name},`;
  const greetingText = isDutch ? `Beste ${lead.name},` : `Hello ${lead.name},`;
  const closing = isDutch
    ? "Dank u voor uw bericht. Met vriendelijke groet, Huurbaken"
    : "Thank you for getting in touch. Kind regards, Huurbaken";

  return {
    subject: isDutch
      ? "We hebben uw aanvraag ontvangen"
      : "We’ve received your enquiry",
    html: `<!doctype html><html lang="${isDutch ? "nl" : "en"}"><body style="margin:0;padding:24px;background:#f7f3ec;font-family:Arial,sans-serif;color:#14202b"><table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:600px;margin:0 auto;background:#fff;border-collapse:collapse"><tr><td style="padding:24px;background:#0b3c49;color:#fff;font-size:20px;font-weight:bold">Huurbaken</td></tr><tr><td style="padding:28px"><p style="margin-top:0">${greeting}</p><h1 style="font-size:24px;color:#0b3c49">${heading}</h1><p>${isDutch ? "Dank u voor het delen van uw gegevens. We nemen binnen één werkdag contact met u op." : "Thank you for sharing your details. We’ll be in touch within one business day."}</p><h2 style="font-size:18px;color:#0b3c49">${next}</h2><ol>${steps.map((step) => `<li style="margin:0 0 10px;padding-left:4px">${escapeHtml(step)}</li>`).join("")}</ol><p style="margin-bottom:0">${closing}</p></td></tr></table></body></html>`,
    text: `${greetingText}\n\n${heading}\n\n${isDutch ? "Dank u voor het delen van uw gegevens. We nemen binnen één werkdag contact met u op." : "Thank you for sharing your details. We’ll be in touch within one business day."}\n\n${next}\n${steps.map((step, index) => `${index + 1}. ${step}`).join("\n")}\n\n${closing}`,
  };
}

export function buildLeadEmails(lead: Lead): LeadEmails {
  return {
    team: buildTeamEmail(lead),
    owner: buildOwnerEmail(lead),
  };
}
