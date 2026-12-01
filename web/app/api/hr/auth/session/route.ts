import { HR_DASHBOARD_PATH, getSession, hrJson, sessionSecret } from "@/lib/hr/session";

/** Port of ORIGENNT-HR/api/auth/session.js: who is signed in (401 when nobody). */
export function GET(request: Request): Response {
  try {
    const secret = sessionSecret();
    if (!secret)
      return hrJson(500, { success: false, authenticated: false, error: "HR session security is not configured." });
    const session = getSession(request, secret);
    if (!session) return hrJson(401, { success: false, authenticated: false });
    return hrJson(200, {
      success: true,
      authenticated: true,
      user: {
        username: session.username || "",
        name: session.name || "",
        email: session.email || "",
        role: session.role || "hr",
      },
      redirect: HR_DASHBOARD_PATH,
    });
  } catch (error) {
    console.error("ORIGENNT HR session error:", error);
    return hrJson(401, { success: false, authenticated: false });
  }
}

const notAllowed = () => hrJson(405, { success: false, error: "Method not allowed." });
export { notAllowed as POST, notAllowed as PUT, notAllowed as PATCH, notAllowed as DELETE };
