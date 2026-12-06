# AGENTS.md

Huurbaken: bilingual (NL/EN) website for a fictional German company that buys
rented property from owners. Main goal: owners submit the lead form.

## Stack

Next.js App Router, TypeScript, Tailwind, next-intl, react-hook-form + zod,
PostgreSQL (Neon) + Prisma, Nodemailer (Brevo SMTP). Hosted on Vercel.

## Commands

- npm run dev
- npx prisma migrate dev
- npm run build
- npm run test:e2e

## Rules

- All UI text lives in src/messages/nl.json and en.json. No hardcoded strings.
- Validation uses one shared zod schema in src/lib. Never duplicate it.
- Save the lead first, then send emails. Email failure must not fail the request.
- Never store raw IPs. Never expose secrets to the client.
- Colors and fonts come from BRAND.md tokens. Do not add new ones.

<!-- BEGIN:nextjs-agent-rules -->

(keep the generated block exactly as it is)
<!-- END:nextjs-agent-rules -->
