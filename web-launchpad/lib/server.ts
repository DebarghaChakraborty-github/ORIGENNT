import "server-only";
import { createHash, createHmac, timingSafeEqual } from "node:crypto";
import { razorpayConfig } from "@/lib/razorpay/server";
import { razorpayRequest } from "@/lib/razorpay/rest";
import catalogue from "./catalogue.json";

/*
 * Port of launchpad/api/_lib.js (Phase 5). Same behaviour, same messages, same Supabase/Razorpay calls.
 * Differences (see docs/MIGRATION_LOG.md):
 *  - the price list is catalogue.json (the old _lib.js required ./catalogue.json but the file was committed as
 *    `catalogue` without extension, so every launchpad function crashed on the live site — old bug, fixed)
 *  - Razorpay keys come through razorpayConfig(): live keys need RAZORPAY_ALLOW_LIVE=true (D17)
 */

export type CatalogueItem = { id: string; name: string; price: number };
export const CATALOGUE: CatalogueItem[] = catalogue;
export const PROGRAMS: Record<string, { name: string; price: number }> = {
  basic: { name: "Basic Internship", price: 1499 },
  adv: { name: "Advanced Internship", price: 4999 },
  lt: { name: "Long-Term Program", price: 9999 },
};

/** JSON response with `Cache-Control: no-store` (old json()). */
export function json(status: number, data: unknown, headers: Record<string, string> = {}): Response {
  return new Response(JSON.stringify(data), {
    status,
    headers: { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store", ...headers },
  });
}
/** HTML response, no-store, no referrer (old html()). */
export function html(status: number, content: string): Response {
  return new Response(content, {
    status,
    headers: {
      "Content-Type": "text/html; charset=utf-8",
      "Cache-Control": "no-store",
      "Referrer-Policy": "no-referrer",
    },
  });
}
export const methodNotAllowed = (allow: string) => json(405, { error: "Method not allowed" }, { Allow: allow });

/** Parsed JSON body, `{}` for an empty body, null when it isn't valid JSON (old body()). */
export async function readBody(request: Request): Promise<Record<string, unknown> | null> {
  const raw = await request.text().catch(() => "");
  try {
    const parsed: unknown = JSON.parse(raw || "{}");
    return parsed && typeof parsed === "object" ? (parsed as Record<string, unknown>) : null;
  } catch {
    return null;
  }
}

export const sha256 = (value: unknown) => createHash("sha256").update(String(value)).digest("hex");
export const hmac = (value: unknown, secret: string) =>
  createHmac("sha256", secret).update(String(value)).digest("hex");
export function safeEqual(a: unknown, b: unknown): boolean {
  if (typeof a !== "string" || typeof b !== "string") return false;
  const aa = Buffer.from(a);
  const bb = Buffer.from(b);
  return aa.length === bb.length && timingSafeEqual(aa, bb);
}

/** Names of missing env vars. RAZORPAY_KEY_ID/SECRET count as missing when razorpayConfig() refuses them. */
export function requireEnv(names: string[]): string[] {
  const rzp = razorpayConfig();
  return names.filter((n) => (n.startsWith("RAZORPAY_KEY_") ? !rzp : !process.env[n]));
}

export class HttpError extends Error {
  constructor(
    message: string,
    readonly status?: number,
    readonly detail?: unknown,
  ) {
    super(message);
  }
}

/** Supabase PostgREST call (old db()). */
export async function db<T = unknown>(path: string, options: RequestInit = {}): Promise<T> {
  const base = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_SECRET_KEY;
  if (!base || !key) throw new Error("Supabase server configuration is incomplete");
  const response = await fetch(`${base.replace(/\/+$/, "")}/rest/v1/${path}`, {
    ...options,
    headers: {
      apikey: key,
      Authorization: `Bearer ${key}`,
      "Content-Type": "application/json",
      ...(options.headers as Record<string, string> | undefined),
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
  if (!response.ok) throw new HttpError(`Database request failed (${response.status})`, response.status, data);
  return data as T;
}

/** Razorpay REST call with the server keys (old razorpay()). */
export async function razorpay<T = Record<string, unknown>>(path: string, options: RequestInit = {}): Promise<T> {
  const config = razorpayConfig();
  if (!config) throw new Error("Razorpay server configuration is incomplete");
  return razorpayRequest<T>(config.keyId, config.keySecret, path, options);
}

export const validEmail = (value: unknown) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(value ?? "").trim());
export function normalizePhone(value: unknown): string | null {
  const phone = String(value ?? "")
    .trim()
    .replace(/[\s().-]/g, "");
  return /^\+?[0-9]{10,15}$/.test(phone) ? phone : null;
}
export const validText = (value: unknown, max = 160) =>
  typeof value === "string" && value.trim().length > 0 && value.trim().length <= max;

function cronSecret(): string {
  const secret = process.env.CRON_SECRET;
  if (!secret) throw new Error("Reminder scheduler is not configured");
  return secret;
}
export const resumeSignature = (id: string) => hmac(`resume:${id}`, cronSecret());
export const unsubscribeSignature = (id: string) => hmac(`unsubscribe:${id}`, cronSecret());
export const inr = (paise: number) => `₹${(paise / 100).toLocaleString("en-IN", { maximumFractionDigits: 2 })}`;

/** Status of an error thrown by db()/razorpay(), for the same log lines as the old code. */
export const errorStatus = (error: unknown) =>
  error && typeof error === "object" && "status" in error ? (error as { status?: number }).status : undefined;
