// Port of launchpad/api/health.js. Any method, like the old function.
function handler(): Response {
  return Response.json({ ok: true, service: "launchpad-api" }, { headers: { "Cache-Control": "no-store" } });
}
export { handler as GET, handler as POST, handler as HEAD, handler as PUT, handler as PATCH, handler as DELETE };
