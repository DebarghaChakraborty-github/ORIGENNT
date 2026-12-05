import { createHmac, timingSafeEqual } from "node:crypto";

/*
 * Port of ORIGENNT-HR/api/_lib/session.js. Same cookie name, token format (base64url JSON + "." +
 * base64url HMAC-SHA256), 8-hour lifetime and cookie flags (Path=/; HttpOnly; Secure; SameSite=Lax), so a
 * cookie issued by the old code verifies here and vice versa. Also used by proxy.ts to guard the dashboard, so it
 * must not import "server-only" (proxy runs outside the React server graph).
 */

export const SESSION_COOKIE = "origennt_hr_session";
export const SESSION_TTL_SECONDS = 8 * 60 * 60;

export type HrSession = {
  sub: string;
  username: string;
  email: string;
  name: string;
  role: string;
  iat: number;
  exp: number;
};

const b64url = (value: string) => Buffer.from(value).toString("base64url");

export function signPayload(payload: HrSession, secret: string): string {
  const body = b64url(JSON.stringify(payload));
  const signature = createHmac("sha256", secret).update(body).digest("base64url");
  return `${body}.${signature}`;
}

export function verifyToken(token: string | undefined | null, secret: string | undefined | null): HrSession | null {
  if (!token || !secret) return null;
  const parts = String(token).split(".");
  if (parts.length !== 2) return null;
  const [body, signature] = parts;
  const expected = createHmac("sha256", secret).update(body).digest("base64url");
  if (signature.length !== expected.length || !timingSafeEqual(Buffer.from(signature), Buffer.from(expected)))
    return null;
  try {
    const payload = JSON.parse(Buffer.from(body, "base64url").toString("utf8")) as HrSession;
    if (!payload.exp || payload.exp <= Date.now()) return null;
    return payload;
  } catch {
    return null;
  }
}

/** Cookie header parser of the old code (decodeURIComponent, falling back to the raw value). */
export function parseCookies(header: string | null): Record<string, string> {
  const cookies: Record<string, string> = {};
  (header || "").split(";").forEach((part) => {
    const index = part.indexOf("=");
    if (index === -1) return;
    const key = part.slice(0, index).trim();
    const value = part.slice(index + 1).trim();
    if (!key) return;
    try {
      cookies[key] = decodeURIComponent(value);
    } catch {
      cookies[key] = value;
    }
  });
  return cookies;
}

export const sessionSecret = () => String(process.env.HR_SESSION_SECRET || "").trim();

export function getSession(request: Request, secret: string): HrSession | null {
  return verifyToken(parseCookies(request.headers.get("cookie"))[SESSION_COOKIE], secret);
}

export const buildSessionCookie = (token: string) =>
  [
    `${SESSION_COOKIE}=${encodeURIComponent(token)}`,
    "Path=/",
    "HttpOnly",
    "Secure",
    "SameSite=Lax",
    `Max-Age=${SESSION_TTL_SECONDS}`,
  ].join("; ");

export const buildClearCookie = () =>
  [`${SESSION_COOKIE}=`, "Path=/", "HttpOnly", "Secure", "SameSite=Lax", "Max-Age=0"].join("; ");

/** Creates the session payload + Set-Cookie value (old issueSession). Throws when HR_SESSION_SECRET is missing. */
export function issueSession(user: { sub?: string; username?: string; email?: string; name?: string; role?: string }) {
  const secret = sessionSecret();
  if (!secret) throw new Error("HR session security is not configured.");
  const now = Date.now();
  const payload: HrSession = {
    sub: user.sub || user.username || user.email || "",
    username: user.username || "",
    email: user.email || "",
    name: user.name || user.username || user.email || "HR User",
    role: user.role || "hr",
    iat: now,
    exp: now + SESSION_TTL_SECONDS * 1000,
  };
  return { payload, cookie: buildSessionCookie(signPayload(payload, secret)) };
}

/** JSON response with `Cache-Control: no-store` (the old HR vercel.json set it on /api/(.*)). */
export function hrJson(status: number, body: unknown, setCookie?: string): Response {
  const headers = new Headers({ "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store" });
  if (setCookie) headers.set("Set-Cookie", setCookie);
  return new Response(JSON.stringify(body), { status, headers });
}

/** Where login/session responses send the browser — unchanged from the old code. */
export const HR_DASHBOARD_PATH = "/index.html";
