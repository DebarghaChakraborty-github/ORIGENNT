import "server-only";
import { CATALOG, type Offer } from "./catalog";

/** Port of the helpers shared by offers/api/create-order.js and verify-payment.js. */
export type Choice = "full" | "half" | "reserve";
export const CHOICES: Choice[] = ["full", "half", "reserve"];

export function json(status: number, body: unknown): Response {
  return new Response(JSON.stringify(body), { status, headers: { "Content-Type": "application/json" } });
}

/** Request body as an object (`{}` when missing or not JSON, like the old `req.body || {}`). */
export async function readBody(request: Request): Promise<Record<string, unknown>> {
  try {
    const parsed: unknown = await request.json();
    return parsed && typeof parsed === "object" ? (parsed as Record<string, unknown>) : {};
  } catch {
    return {};
  }
}

export const findOffer = (offerId: unknown): Offer | undefined =>
  typeof offerId === "string" && Object.hasOwn(CATALOG, offerId) ? CATALOG[offerId] : undefined;

/** Full price, 50 % or the ₹999 booking amount (rupees). */
export const amountFor = (offer: Offer, choice: Choice) =>
  choice === "full" ? offer.price : choice === "half" ? offer.price / 2 : 999;

export const isChoice = (value: unknown): value is Choice => CHOICES.includes(value as Choice);
