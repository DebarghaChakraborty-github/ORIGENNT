import { createHmac } from "node:crypto";
import { getSession, hrJson } from "@/lib/hr/session";

/*
 * Port of ORIGENNT-HR/api/hr.js — the session-protected proxy from the HR dashboard to the Google Apps Script
 * backend (this is the live one, on hr.origennt.com). The root api/hr.js (no login check, hard-coded Apps
 * Script URL, no caller) is NOT ported — decision D15.
 */

const RESERVED = ["key", "userEmail", "userName", "authTs", "authSig"];

const signIdentity = (email: string, timestamp: string, secret: string) =>
  createHmac("sha256", secret).update(`${email}|${timestamp}`).digest("hex");

async function handler(request: Request): Promise<Response> {
  try {
    const sessionSecret = String(process.env.HR_SESSION_SECRET || "").trim();
    const appsScriptUrl = String(process.env.HR_APPS_SCRIPT_URL || "").trim();
    const apiSecret = String(process.env.HR_API_SECRET || "").trim();
    const identitySecret = String(process.env.HR_IDENTITY_SIGNING_SECRET || "").trim();
    if (!sessionSecret || !appsScriptUrl || !apiSecret || !identitySecret)
      return hrJson(500, { success: false, error: "HR backend security configuration is incomplete." });

    const session = getSession(request, sessionSecret);
    if (!session) return hrJson(401, { success: false, error: "Authentication required." });

    const email = String(session.email || "")
      .trim()
      .toLowerCase();
    const name = String(session.name || session.username || email);
    if (!email) return hrJson(401, { success: false, error: "Authenticated account has no email identity." });

    const timestamp = String(Date.now());
    const target = new URL(appsScriptUrl);
    target.searchParams.set("key", apiSecret);
    target.searchParams.set("userEmail", email);
    target.searchParams.set("userName", name);
    target.searchParams.set("authTs", timestamp);
    target.searchParams.set("authSig", signIdentity(email, timestamp, identitySecret));

    const init: RequestInit = { method: request.method, headers: { Accept: "application/json" }, cache: "no-store" };
    if (request.method === "GET") {
      // Same as the old loop over req.query: repeated keys are appended, single keys set.
      const query = new URL(request.url).searchParams;
      for (const key of new Set(query.keys())) {
        if (RESERVED.includes(key)) continue;
        const values = query.getAll(key);
        if (values.length > 1) values.forEach((item) => target.searchParams.append(key, item));
        else target.searchParams.set(key, values[0]);
      }
    } else {
      const body = (await request.json().catch(() => ({}))) as { action?: unknown; data?: unknown } | null;
      init.headers = { Accept: "application/json", "Content-Type": "application/json" };
      init.body = JSON.stringify({
        action: body?.action || "",
        data: body?.data || {},
        userEmail: email,
        userName: name,
        authTs: timestamp,
        authSig: signIdentity(email, timestamp, identitySecret),
      });
    }

    const response = await fetch(target.toString(), init);
    const text = await response.text();
    let data: unknown;
    try {
      data = JSON.parse(text);
    } catch {
      return hrJson(502, { success: false, error: "HR backend returned a non-JSON response." });
    }
    return hrJson(response.ok ? 200 : response.status, data);
  } catch (error) {
    console.error("ORIGENNT HR proxy error:", error);
    return hrJson(500, { success: false, error: "HR backend request failed." });
  }
}

const notAllowed = () => hrJson(405, { success: false, error: "Method not allowed." });
export { handler as GET, handler as POST, notAllowed as PUT, notAllowed as PATCH, notAllowed as DELETE };
