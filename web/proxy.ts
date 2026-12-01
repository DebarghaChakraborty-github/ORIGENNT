import { NextResponse, type NextRequest } from "next/server";
import { SESSION_COOKIE, sessionSecret, verifyToken } from "@/lib/hr/session";

/*
 * Phase 5 sub-apps (decision D13: merged into this app).
 *
 * 1. Old sub-domains keep working once they point at this project (Phase 6): requests for
 *    launchpad.origennt.com and hr.origennt.com are rewritten (URL in the browser unchanged) to the merged routes,
 *    so reminder-email links, the Razorpay webhook URL, bookmarks and the old HR paths stay valid:
 *      launchpad.origennt.com/                      → /launchpad
 *      launchpad.origennt.com/api/<name>            → /api/launchpad/<name>   (create-order, verify-payment, resume,
 *                                                      razorpay-webhook, reminders, reminder-optout, health)
 *      launchpad.origennt.com/favicon.png, …        → /launchpad/favicon.png, … (public/launchpad/)
 *      hr.origennt.com/ and /index.html             → /hr
 *      hr.origennt.com/login.html                   → /hr/login
 *      hr.origennt.com/api/auth/<login|logout|session> → /api/hr/auth/<…>     (/api/hr is the same path)
 * 2. The HR dashboard is only served with a valid session cookie (decision D16). Without one: redirect to the
 *    login page (the old page was served to anyone and its script then sent visitors to /login.html).
 */

const LAUNCHPAD_HOST = "launchpad.origennt.com";
const HR_HOST = "hr.origennt.com";
const LAUNCHPAD_API = new Set([
  "create-order",
  "verify-payment",
  "resume",
  "razorpay-webhook",
  "reminders",
  "reminder-optout",
  "health",
]);
const LAUNCHPAD_FILES = new Set([
  "/favicon.png",
  "/apple-touch-icon.png",
  "/og-image.png",
  "/robots.txt",
  "/sitemap.xml",
  "/llms.txt",
]);

function mapPath(host: string, path: string): string {
  if (host === LAUNCHPAD_HOST) {
    if (path === "/" || path === "/index.html") return "/launchpad";
    const api = /^\/api\/([a-z-]+)$/.exec(path);
    if (api && LAUNCHPAD_API.has(api[1])) return `/api/launchpad/${api[1]}`;
    if (LAUNCHPAD_FILES.has(path)) return `/launchpad${path}`;
  } else if (host === HR_HOST) {
    if (path === "/" || path === "/index.html") return "/hr";
    if (path === "/login.html") return "/hr/login";
    const auth = /^\/api\/auth\/(login|logout|session)$/.exec(path);
    if (auth) return `/api/hr/auth/${auth[1]}`;
  }
  return path;
}

export function proxy(request: NextRequest) {
  const host = (request.headers.get("x-forwarded-host") ?? request.headers.get("host") ?? "")
    .split(",")[0]
    .trim()
    .split(":")[0]
    .toLowerCase();
  const path = request.nextUrl.pathname;
  const target = mapPath(host, path);

  if (target === "/hr") {
    const token = request.cookies.get(SESSION_COOKIE)?.value;
    if (!verifyToken(token, sessionSecret())) {
      const login = request.nextUrl.clone();
      login.pathname = host === HR_HOST ? "/login.html" : "/hr/login";
      login.search = "";
      const response = NextResponse.redirect(login);
      response.headers.set("Cache-Control", "no-store, max-age=0");
      return response;
    }
  }

  if (target === path) return NextResponse.next();
  const url = request.nextUrl.clone();
  url.pathname = target;
  return NextResponse.rewrite(url);
}

export const config = {
  // Only the paths that can be rewritten or guarded (static files and /_next never reach the proxy).
  matcher: [
    "/",
    "/index.html",
    "/login.html",
    "/hr",
    "/api/:name",
    "/api/auth/:name",
    "/favicon.png",
    "/apple-touch-icon.png",
    "/og-image.png",
    "/robots.txt",
    "/sitemap.xml",
    "/llms.txt",
  ],
};
