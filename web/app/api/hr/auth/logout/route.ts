import { buildClearCookie, hrJson } from "@/lib/hr/session";

/** Port of ORIGENNT-HR/api/auth/logout.js: clears the session cookie (the old dashboard has no button calling it). */
export function POST(): Response {
  return hrJson(200, { success: true }, buildClearCookie());
}

const notAllowed = () => hrJson(405, { success: false, error: "Method not allowed." });
export { notAllowed as GET, notAllowed as PUT, notAllowed as PATCH, notAllowed as DELETE };
