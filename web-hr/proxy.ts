import { NextResponse, type NextRequest } from "next/server";
import { SESSION_COOKIE, sessionSecret, verifyToken } from "@/lib/session";

/*
 * The HR dashboard (/ and /index.html) is only served with a valid session cookie (decision D16). Without one:
 * redirect to /login.html. The old dashboard HTML was served to anyone and its script then sent logged-out
 * visitors to /login.html — same outcome, but nothing of the dashboard is sent without a session.
 * (Next 16's name for middleware is "proxy".)
 */
export function proxy(request: NextRequest) {
  if (verifyToken(request.cookies.get(SESSION_COOKIE)?.value, sessionSecret())) return NextResponse.next();
  const login = request.nextUrl.clone();
  login.pathname = "/login.html";
  login.search = "";
  const response = NextResponse.redirect(login);
  response.headers.set("Cache-Control", "no-store, max-age=0");
  return response;
}

export const config = { matcher: ["/", "/index.html"] };
