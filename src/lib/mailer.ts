import nodemailer, { type Transporter } from "nodemailer";

const globalForMailer = globalThis as typeof globalThis & {
  huurbakenMailer?: Transporter;
};

export function getMailer(): Transporter {
  if (globalForMailer.huurbakenMailer) return globalForMailer.huurbakenMailer;

  const host = process.env.SMTP_HOST;
  if (!host)
    throw new Error("SMTP_HOST must be configured before sending mail.");

  const port = Number(process.env.SMTP_PORT ?? 587);
  if (!Number.isInteger(port) || port < 1 || port > 65535) {
    throw new Error("SMTP_PORT must be a valid TCP port.");
  }

  globalForMailer.huurbakenMailer = nodemailer.createTransport({
    host,
    port,
    secure: port === 465,
    auth:
      process.env.SMTP_USER && process.env.SMTP_PASS
        ? { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS }
        : undefined,
  });

  return globalForMailer.huurbakenMailer;
}
