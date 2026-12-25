import { NextRequest, NextResponse } from "next/server";

export async function GET(req: NextRequest) {
  const apiKey = process.env.GOOGLE_PLACES_API_KEY;
  const placeId =
    req.nextUrl.searchParams.get("placeId") || process.env.GOOGLE_PLACE_ID;

  if (!apiKey || !placeId) {
    return NextResponse.json(
      {
        connected: false,
        error:
          "Add GOOGLE_PLACES_API_KEY in .env.local and provide a Google Place ID to auto-sync live Google Reviews. Until then, you can add or paste real reviews manually below.",
      },
      { status: 400 }
    );
  }

  try {
    // Google Places API (New)
    const res = await fetch(
      `https://places.googleapis.com/v1/places/${encodeURIComponent(placeId)}`,
      {
        headers: {
          "Content-Type": "application/json",
          "X-Goog-Api-Key": apiKey,
          "X-Goog-FieldMask":
            "displayName,rating,userRatingCount,reviews,googleMapsUri",
        },
        cache: "no-store",
      }
    );

    if (!res.ok) {
      const txt = await res.text();
      return NextResponse.json(
        { connected: false, error: `Google API error: ${txt}` },
        { status: res.status }
      );
    }

    const data = await res.json();
    const reviews = Array.isArray(data.reviews)
      ? data.reviews.map(
          (
            r: {
              authorAttribution?: { displayName?: string };
              rating?: number;
              text?: { text?: string };
              relativePublishTimeDescription?: string;
            },
            idx: number
          ) => ({
            id: `google-${Date.now()}-${idx}`,
            author: r.authorAttribution?.displayName || "Google User",
            rating: r.rating || 5,
            text: r.text?.text || "",
            relativeTime: r.relativePublishTimeDescription || "Recently",
            source: "Google" as const,
            verified: true,
          })
        )
      : [];

    return NextResponse.json({
      connected: true,
      rating: data.rating ?? 0,
      totalReviewCount: data.userRatingCount ?? reviews.length,
      googleMapsUri: data.googleMapsUri ?? "",
      reviews,
    });
  } catch (err) {
    return NextResponse.json(
      {
        connected: false,
        error:
          err instanceof Error
            ? err.message
            : "Failed to reach Google Places API",
      },
      { status: 500 }
    );
  }
}