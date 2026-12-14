// Sends the contact form to Mouad's inbox through Resend.
// Needs RESEND_API_KEY on the server. Optional: CONTACT_TO (recipient) and CONTACT_FROM (verified sender).
export const runtime = "nodejs";

const RESEND_URL = process.env.RESEND_API_URL ?? "https://api.resend.com/emails";
const hits = new Map<string, number[]>();

// Best-effort limit per instance: 3 messages per IP per 10 minutes.
function limited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < 10 * 60 * 1000);
  recent.push(now);
  hits.set(ip, recent);
  return recent.length > 3;
}

const json = (body: object, status = 200) => Response.json(body, { status });
const clean = (v: unknown, max: number) => (typeof v === "string" ? v.trim().slice(0, max) : "");

export async function POST(req: Request) {
  let data: Record<string, unknown>;
  try {
    data = await req.json();
  } catch {
    return json({ error: "invalid" }, 400);
  }

  // Hidden field that only bots fill in: pretend it worked.
  if (clean(data.company, 200)) return json({ ok: true });

  const name = clean(data.name, 120);
  const email = clean(data.email, 200);
  const message = clean(data.message, 4000);
  if (!name || !message || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return json({ error: "invalid" }, 400);

  const ip = req.headers.get("x-forwarded-for")?.split(",")[0].trim() ?? "unknown";
  if (limited(ip)) return json({ error: "rate_limited" }, 429);

  const key = process.env.RESEND_API_KEY;
  if (!key) return json({ error: "not_configured" }, 503);

  const res = await fetch(RESEND_URL, {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: process.env.CONTACT_FROM ?? "Portfolio <onboarding@resend.dev>",
      to: [process.env.CONTACT_TO ?? "mouad.ziroudi@gmail.com"],
      reply_to: email,
      subject: `New message from ${name}`,
      text: `${message}\n\n${name} <${email}>`,
    }),
  }).catch(() => null);

  if (!res || !res.ok) return json({ error: "send_failed" }, 502);
  return json({ ok: true });
}
