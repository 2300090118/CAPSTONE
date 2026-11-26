import "jsr:@supabase/functions-js/edge-runtime.d.ts";

declare const Deno: {
  serve: (handler: (request: Request) => Promise<Response>) => void;
};

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};

function distanceKm(
  lat1: number,
  lon1: number,
  lat2: number,
  lon2: number
) {
  const R = 6371;
  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLon = ((lon2 - lon1) * Math.PI) / 180;

  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos((lat1 * Math.PI) / 180) *
      Math.cos((lat2 * Math.PI) / 180) *
      Math.sin(dLon / 2) ** 2;

  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response("ok", {
      headers: corsHeaders,
    });
  }

  if (req.method !== "POST") {
    return new Response(
      JSON.stringify({ error: "Only POST is allowed" }),
      {
        status: 405,
        headers: {
          ...corsHeaders,
          "Content-Type": "application/json",
        },
      }
    );
  }

  try {
    const body = await req.json();

    const latitude = Number(body.latitude);
    const longitude = Number(body.longitude);
    const specialty = String(body.specialty ?? "").toLowerCase();

    if (
      !Number.isFinite(latitude) ||
      !Number.isFinite(longitude) ||
      latitude < -90 ||
      latitude > 90 ||
      longitude < -180 ||
      longitude > 180
    ) {
      return new Response(
        JSON.stringify({ error: "Invalid location coordinates" }),
        {
          status: 400,
          headers: {
            ...corsHeaders,
            "Content-Type": "application/json",
          },
        }
      );
    }

    const radius = 5000;

    let specialtyFilters = "";

    if (
      specialty.includes("physio") ||
      specialty.includes("physiotherapy")
    ) {
      specialtyFilters = `
        nwr(around:${radius},${latitude},${longitude})["healthcare"="physiotherapist"];
      `;
    } else if (
      specialty.includes("nutrition") ||
      specialty.includes("diet")
    ) {
      specialtyFilters = `
        nwr(around:${radius},${latitude},${longitude})["healthcare"="dietitian"];
        nwr(around:${radius},${latitude},${longitude})["healthcare"="nutritionist"];
      `;
    }

    const query = `
      [out:json][timeout:20];

      (
        ${specialtyFilters}

        nwr(around:${radius},${latitude},${longitude})["amenity"="hospital"];
        nwr(around:${radius},${latitude},${longitude})["amenity"="clinic"];
        nwr(around:${radius},${latitude},${longitude})["amenity"="doctors"];
        nwr(around:${radius},${latitude},${longitude})["healthcare"="hospital"];
        nwr(around:${radius},${latitude},${longitude})["healthcare"="clinic"];
        nwr(around:${radius},${latitude},${longitude})["healthcare"="doctor"];
      );

      out center;
    `;

    const response = await fetch(
      "https://overpass-api.de/api/interpreter",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/x-www-form-urlencoded",
        },
        body: new URLSearchParams({
          data: query,
        }),
      }
    );

    if (!response.ok) {
      throw new Error(`Overpass returned ${response.status}`);
    }

    const data = await response.json();

    const facilities = (data.elements ?? [])
      .map((element: any) => {
        const lat =
          element.lat ??
          element.center?.lat ??
          null;

        const lon =
          element.lon ??
          element.center?.lon ??
          null;

        if (lat === null || lon === null) {
          return null;
        }

        const tags = element.tags ?? {};

        const distance = distanceKm(
          latitude,
          longitude,
          Number(lat),
          Number(lon)
        );

        return {
          id: `${element.type}-${element.id}`,
          name:
            tags.name ||
            tags["name:en"] ||
            "Healthcare Facility",
          latitude: Number(lat),
          longitude: Number(lon),
          address:
            tags["addr:full"] ||
            [
              tags["addr:housenumber"],
              tags["addr:street"],
              tags["addr:city"],
            ]
              .filter(Boolean)
              .join(", ") ||
            null,
          type:
            tags.healthcare ||
            tags.amenity ||
            "healthcare",
          openingHours: tags.opening_hours || null,
          distanceKm: Number(distance.toFixed(2)),
        };
      })
      .filter(Boolean)
      .sort(
        (a: any, b: any) =>
          a.distanceKm - b.distanceKm
      )
      .slice(0, 10);

    return new Response(
      JSON.stringify({
        success: true,
        facilities,
        count: facilities.length,
      }),
      {
        status: 200,
        headers: {
          ...corsHeaders,
          "Content-Type": "application/json",
        },
      }
    );
  } catch (error) {
    console.error("Nearby healthcare error:", error);

    return new Response(
      JSON.stringify({
        success: false,
        error: "Unable to search nearby healthcare facilities",
      }),
      {
        status: 500,
        headers: {
          ...corsHeaders,
          "Content-Type": "application/json",
        },
      }
    );
  }
});