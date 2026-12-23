import "server-only";

/** Error from a Razorpay REST call; `status` is the HTTP status (absent for network errors). */
export class RazorpayError extends Error {
  constructor(
    message: string,
    readonly status?: number,
    readonly detail?: unknown,
  ) {
    super(message);
  }
}

/**
 * Minimal Razorpay REST client (https://api.razorpay.com/v1/…, Basic auth) used by the Phase 5 sub-apps.
 * Same calls as the old code: launchpad used raw fetch, offers used the `razorpay` npm SDK
 * (orders.create / orders.fetch / payments.fetch are these same endpoints).
 */
export async function razorpayRequest<T = Record<string, unknown>>(
  keyId: string,
  keySecret: string,
  path: string,
  init: RequestInit = {},
): Promise<T> {
  const response = await fetch(`https://api.razorpay.com/v1/${path.replace(/^\//, "")}`, {
    ...init,
    headers: {
      Authorization: `Basic ${Buffer.from(`${keyId}:${keySecret}`).toString("base64")}`,
      "Content-Type": "application/json",
      ...(init.headers as Record<string, string> | undefined),
    },
    cache: "no-store",
  });
  const text = await response.text();
  let data: unknown = null;
  try {
    data = text ? JSON.parse(text) : null;
  } catch {
    data = text;
  }
  if (!response.ok) throw new RazorpayError(`Razorpay request failed (${response.status})`, response.status, data);
  return data as T;
}

/** Fields of Razorpay order/payment entities the sub-apps compare. */
export type RazorpayOrderEntity = {
  id: string;
  amount: number;
  amount_paid?: number;
  currency: string;
  notes?: Record<string, string> | unknown[];
};
export type RazorpayPaymentEntity = { id: string; order_id: string; amount: number; currency: string; status: string };
