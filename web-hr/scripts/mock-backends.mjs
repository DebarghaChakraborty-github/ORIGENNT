// LOCAL TESTING ONLY. Stand-in for the HR Google Apps Script (it also fakes a Supabase table, used by web-launchpad),
// so the APIs can be tried on localhost without touching real services.
// Usage (from web-hr/): node scripts/mock-backends.mjs  → http://127.0.0.1:5701, with the "Local testing" values
// of .env.example in .env.local. HR test login: tester / correct-horse
import { createServer } from "node:http";
import { createHmac } from "node:crypto";

const API_SECRET = "test-hr-api-secret";
const IDENTITY_SECRET = "test-hr-identity-secret";
const SUPABASE_KEY = "test-supabase-key";
const log = [];
const drafts = []; // launchpad_checkout_drafts rows

const read = (req) =>
  new Promise((r) => {
    let b = "";
    req.on("data", (c) => (b += c));
    req.on("end", () => r(b));
  });
const send = (res, status, body) => {
  res.writeHead(status, { "content-type": "application/json" });
  res.end(JSON.stringify(body));
};

createServer(async (req, res) => {
  const url = new URL(req.url, "http://x");
  const body = await read(req);
  log.push({
    method: req.method,
    path: url.pathname,
    query: Object.fromEntries(url.searchParams),
    body,
    auth: req.headers.authorization,
    apikey: req.headers.apikey,
  });
  if (url.pathname === "/_log") return send(res, 200, log);
  if (url.pathname === "/_drafts") {
    if (req.method === "POST") {
      drafts.push(JSON.parse(body));
      return send(res, 201, {});
    }
    return send(res, 200, drafts);
  }

  if (url.pathname === "/exec") {
    if (url.searchParams.get("key") !== API_SECRET) return send(res, 200, { success: false, error: "Bad key" });
    if (req.method === "POST") {
      const data = JSON.parse(body || "{}");
      if (data.action === "authLogin") {
        const ok = data.data?.username === "tester" && data.data?.password === "correct-horse";
        return send(
          res,
          200,
          ok
            ? {
                success: true,
                user: { username: "tester", email: "Tester@Example.test", name: "Test User", role: "Admin" },
              }
            : { success: false, error: "Invalid username or password." },
        );
      }
      const sig = createHmac("sha256", IDENTITY_SECRET).update(`${data.userEmail}|${data.authTs}`).digest("hex");
      return send(res, 200, {
        success: true,
        echo: { action: data.action, data: data.data, userEmail: data.userEmail, sigOk: sig === data.authSig },
      });
    }
    const q = Object.fromEntries(url.searchParams);
    const sig = createHmac("sha256", IDENTITY_SECRET).update(`${q.userEmail}|${q.authTs}`).digest("hex");
    return send(res, 200, { success: true, echo: { ...q, key: "(hidden)", sigOk: sig === q.authSig } });
  }

  if (url.pathname === "/rest/v1/launchpad_checkout_drafts") {
    if (req.headers.apikey !== SUPABASE_KEY) return send(res, 401, { message: "bad key" });
    const match = (row) =>
      [...url.searchParams].every(([k, v]) => {
        if (["select", "limit", "order"].includes(k)) return true;
        if (v.startsWith("eq.")) return String(row[k]) === v.slice(3);
        if (v.startsWith("in.(")) return v.slice(4, -1).split(",").includes(String(row[k]));
        if (v === "is.null") return row[k] == null;
        return true;
      });
    if (req.method === "GET") return send(res, 200, drafts.filter(match));
    if (req.method === "PATCH") {
      const patch = JSON.parse(body);
      const hit = drafts.filter(match);
      hit.forEach((r) => Object.assign(r, patch));
      return send(res, 200, hit);
    }
    if (req.method === "POST") {
      const rows = JSON.parse(body).map((r) => ({ id: crypto.randomUUID(), ...r }));
      drafts.push(...rows);
      return send(res, 201, rows);
    }
  }
  send(res, 404, { error: "mock: not found" });
}).listen(5701, () => console.log("mock backends on 5701"));
