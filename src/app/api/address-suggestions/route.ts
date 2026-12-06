import { NextResponse } from "next/server";

export const runtime = "nodejs";

type PhotonProperties = {
  name?: string;
  street?: string;
  housenumber?: string;
  postcode?: string;
  city?: string;
  town?: string;
  village?: string;
  municipality?: string;
  locality?: string;
  district?: string;
  country?: string;
};

type PhotonResponse = {
  features?: { properties?: PhotonProperties }[];
};

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const query = searchParams.get("q")?.trim() ?? "";
  const locale = searchParams.get("locale") === "nl" ? "nl" : "en";

  if (query.length < 3) {
    return NextResponse.json({ suggestions: [] });
  }

  if (query.length > 160) {
    return NextResponse.json({ error: "Query is too long." }, { status: 400 });
  }

  const photonUrl = new URL("https://photon.komoot.io/api/");
  photonUrl.searchParams.set("q", query);
  photonUrl.searchParams.set("lang", locale);
  photonUrl.searchParams.set("limit", "5");

  try {
    const response = await fetch(photonUrl, {
      headers: { Accept: "application/json" },
      next: { revalidate: 3600 },
      signal: AbortSignal.timeout(4000),
    });

    if (!response.ok) {
      return NextResponse.json(
        { error: "Address search is temporarily unavailable." },
        { status: 503 },
      );
    }

    const data = (await response.json()) as PhotonResponse;
    const suggestions = (data.features ?? [])
      .map(({ properties = {} }) => {
        const street = [properties.street, properties.housenumber]
          .filter(Boolean)
          .join(" ");
        const address = street || properties.name || "";
        const city =
          properties.city ??
          properties.town ??
          properties.village ??
          properties.municipality ??
          properties.locality ??
          properties.district ??
          "";
        const postcode = properties.postcode ?? "";
        const label = [
          address,
          [postcode, city].filter(Boolean).join(" "),
          properties.country,
        ]
          .filter(Boolean)
          .join(", ");

        return { address, postcode, city, label };
      })
      .filter((suggestion) => suggestion.address.length > 0);

    return NextResponse.json(
      { suggestions },
      {
        headers: {
          "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=86400",
        },
      },
    );
  } catch {
    return NextResponse.json(
      { error: "Address search is temporarily unavailable." },
      { status: 503 },
    );
  }
}
