import { HR_DASHBOARD_PATH, hrJson, issueSession } from "@/lib/hr/session";

/** Port of ORIGENNT-HR/api/auth/login.js: checks the credentials with the Apps Script backend, then sets the session cookie. */

function getAppsScriptUrl(): string {
  const value = String(process.env.HR_APPS_SCRIPT_URL || "").trim();
  if (!value) throw new Error("HR Apps Script URL is not configured.");
  return value;
}
function getApiSecret(): string {
  const value = String(process.env.HR_API_SECRET || "").trim();
  if (!value) throw new Error("HR API secret is not configured.");
  return value;
}

type BackendUser = { username?: string; email?: string; name?: string; role?: string };

async function callAppsScript(username: string, password: string): Promise<{ user?: BackendUser }> {
  const target = new URL(getAppsScriptUrl());
  target.searchParams.set("key", getApiSecret());
  const response = await fetch(target.toString(), {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify({ action: "authLogin", data: { username, password } }),
    cache: "no-store",
  });
  const text = await response.text();
  let data: { success?: boolean; error?: string; user?: BackendUser };
  try {
    data = JSON.parse(text);
  } catch {
    throw new Error("Authentication backend returned an invalid response.");
  }
  if (!response.ok || data.success === false) throw new Error(data.error || "Invalid username or password.");
  return data;
}

export async function POST(request: Request): Promise<Response> {
  try {
    const body = (await request.json().catch(() => ({}))) as { username?: unknown; password?: unknown } | null;
    const username = String(body?.username || "").trim();
    const password = String(body?.password || "");
    if (!username || !password) return hrJson(400, { success: false, error: "Username and password are required." });

    const backend = await callAppsScript(username, password);
    const user = backend.user || {};
    const { payload: session, cookie } = issueSession({
      username: user.username || username,
      email: user.email || "",
      name: user.name || username,
      role: user.role || "hr",
    });
    return hrJson(
      200,
      {
        success: true,
        authenticated: true,
        user: { username: session.username, name: session.name, email: session.email, role: session.role },
        redirect: HR_DASHBOARD_PATH,
      },
      cookie,
    );
  } catch (error) {
    console.error("ORIGENNT HR login error:", error);
    return hrJson(500, { success: false, error: (error instanceof Error && error.message) || "Unable to sign in." });
  }
}

const notAllowed = () => hrJson(405, { success: false, error: "Method not allowed." });
export { notAllowed as GET, notAllowed as PUT, notAllowed as PATCH, notAllowed as DELETE };
