import { ImageResponse } from "next/og";
import { hasLocale } from "next-intl";
import { getTranslations } from "next-intl/server";
import { routing } from "@/i18n/routing";

export const alt =
  "Huurbaken — a thoughtful buyer of rented homes and buildings";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpenGraphImage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) {
    return new ImageResponse(<div>Huurbaken</div>, size);
  }
  const t = await getTranslations({ locale, namespace: "metadata" });
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: "72px",
        backgroundColor: "#F7F3EC",
        color: "#14202B",
        fontFamily: "sans-serif",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
        <div
          style={{
            width: 72,
            height: 72,
            borderRadius: 20,
            backgroundColor: "#0B3C49",
            color: "#F2A93B",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: 48,
            fontWeight: 700,
          }}
        >
          H
        </div>
        <span style={{ fontSize: 42, fontWeight: 700, color: "#0B3C49" }}>
          Huurbaken
        </span>
      </div>
      <div
        style={{
          maxWidth: 1000,
          fontSize: 64,
          lineHeight: 1.1,
          fontWeight: 700,
        }}
      >
        {t("title")}
      </div>
      <div style={{ fontSize: 27, color: "#46535C" }}>
        {locale === "nl"
          ? "Een rustig gesprek over uw verhuurde pand"
          : "A considered conversation about your rented property"}
      </div>
    </div>,
    size,
  );
}
