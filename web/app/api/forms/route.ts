import { NextResponse } from "next/server";

/**
 * POST /api/forms — stores a copy of a website form submission in Supabase
 * (table public.form_submissions, see web/supabase/form_submissions.sql).
 * Uses the same env vars as launchpad: SUPABASE_URL and SUPABASE_SECRET_KEY (server only).
 * If they are not set the request is accepted and ignored, so forms keep working regardless.
 */
const MAX_BYTES = 32_000;

function pick(data: Record<string, unknown>, keys: string[]): string | null {
  for (const [k, v] of Object.entries(data)) {
    if (keys.some((key) => k.toLowerCase().replace(/[^a-z]/g, "").includes(key)) && typeof v === "string" && v.trim()) {
      return v.trim().slice(0, 300);
    }
  }
  return null;
}

export async function POST(request: Request) {
  const raw = await request.text();
  if (raw.length > MAX_BYTES) return NextResponse.json({ ok: false, error: "Too large" }, { status: 413 });

  let body: { form?: unknown; page?: unknown; data?: unknown };
  try {
    body = JSON.parse(raw);
  } catch {
    return NextResponse.json({ ok: false, error: "Bad JSON" }, { status: 400 });
  }
  const form = typeof body.form === "string" ? body.form.trim().slice(0, 60) : "";
  const data = body.data && typeof body.data === "object" && !Array.isArray(body.data) ? (body.data as Record<string, unknown>) : null;
  if (!form || !data || Object.keys(data).length === 0) {
    return NextResponse.json({ ok: false, error: "Missing form or data" }, { status: 400 });
  }

  const base = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_SECRET_KEY;
  if (!base || !key) {
    console.warn("[forms] SUPABASE_URL / SUPABASE_SECRET_KEY not set — submission not stored.");
    return NextResponse.json({ ok: true, stored: false });
  }

  const row = {
    form,
    page: typeof body.page === "string" ? body.page.slice(0, 200) : null,
    name: pick(data, ["fullname", "name"]),
    email: pick(data, ["email"]),
    phone: pick(data, ["phone", "mobile", "whatsapp"]),
    data,
    user_agent: request.headers.get("user-agent")?.slice(0, 300) ?? null,
  };

  try {
    const res = await fetch(`${base.replace(/\/+$/, "")}/rest/v1/form_submissions`, {
      method: "POST",
      headers: {
        apikey: key,
        Authorization: `Bearer ${key}`,
        "Content-Type": "application/json",
        Prefer: "return=minimal",
      },
      body: JSON.stringify(row),
      cache: "no-store",
    });
    if (!res.ok) {
      console.error("[forms] Supabase insert failed", res.status, (await res.text()).slice(0, 300));
      return NextResponse.json({ ok: false, stored: false }, { status: 502 });
    }
  } catch (err) {
    console.error("[forms] Supabase unreachable", err);
    return NextResponse.json({ ok: false, stored: false }, { status: 502 });
  }
  return NextResponse.json({ ok: true, stored: true });
}
