/**
 * GET /api/geo
 * Tells the packages page which currency to show prices in, and the exchange rates from SAR.
 *   - Country comes from Vercel's "x-vercel-ip-country" header (set automatically on Vercel).
 *   - Philippines, Saudi Arabia (and unknown) → PHP, everywhere else → USD.
 *   - Rates come from open.er-api.com (free, no key), cached for 12 hours.
 *     If that service can't be reached, the fallback rates below are used.
 * SAR is always the real price; PHP and USD are shown as an estimate.
 */
export const dynamic = "force-dynamic";

/** Used only if the live rates can't be fetched. USD is pegged at 3.75 SAR. Update PHP now and then. */
const FALLBACK = { USD: 1 / 3.75, PHP: 16.3 };

async function getRates() {
  try {
    const res = await fetch("https://open.er-api.com/v6/latest/SAR", { next: { revalidate: 43200 } });
    if (!res.ok) throw new Error(String(res.status));
    const data = await res.json();
    const USD = Number(data?.rates?.USD);
    const PHP = Number(data?.rates?.PHP);
    if (!USD || !PHP) throw new Error("missing rates");
    return { rates: { USD, PHP }, live: true };
  } catch {
    return { rates: FALLBACK, live: false };
  }
}

export async function GET(request: Request) {
  const country = (request.headers.get("x-vercel-ip-country") || "").toUpperCase();
  const currency = !country || country === "PH" || country === "SA" ? "PHP" : "USD";
  const { rates, live } = await getRates();
  return Response.json(
    { country: country || null, currency, rates, live },
    { headers: { "Cache-Control": "private, no-store" } },
  );
}
