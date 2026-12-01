import { NextResponse } from "next/server";
import { leadSchema } from "@/lib/validation";
import { config } from "@/lib/config";

const hits = new Map<string, { n: number; t: number }>();
function limited(ip: string) {
  const now = Date.now();
  const h = hits.get(ip);
  if (!h || now - h.t > 10 * 60 * 1000) { hits.set(ip, { n: 1, t: now }); return false; }
  h.n += 1;
  return h.n > 5;
}

export async function POST(req: Request) {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0] ?? "unknown";
  if (limited(ip)) return NextResponse.json({ ok: false, error: "Too many attempts. Please try later." }, { status: 429 });

  let body: unknown;
  try { body = await req.json(); } catch { return NextResponse.json({ ok: false, error: "Bad request" }, { status: 400 }); }

  const parsed = leadSchema.safeParse(body);
  if (!parsed.success) return NextResponse.json({ ok: false, error: parsed.error.issues[0]?.message ?? "Invalid data" }, { status: 400 });
  const d = parsed.data;
  if (d.website_url) return NextResponse.json({ ok: true }); // bot: pretend success

  const text = [
    `New salon lead`,
    `Name: ${d.name}`, `WhatsApp: ${d.whatsapp}`, `Salon: ${d.salon}`, `City: ${d.city}`,
    `Email: ${d.email || "-"}`, `Has website: ${d.hasWebsite ?? "-"}`, `Social: ${d.social || "-"}`,
    `Needs: ${(d.needs ?? []).join(", ") || "-"}`, `Style: ${d.style || "-"}`,
    `Best time to call: ${d.callTime || "-"}`, `Notes: ${d.notes || "-"}`,
    `UTM: ${JSON.stringify(d.utm ?? {})}`,
  ].join("\n");

  const tasks: Promise<unknown>[] = [];
  if (process.env.RESEND_API_KEY) {
    tasks.push(fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${process.env.RESEND_API_KEY}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: process.env.RESEND_FROM ?? "Leads <onboarding@resend.dev>",
        to: [process.env.LEAD_NOTIFY_EMAIL ?? config.email],
        subject: `New lead: ${d.salon} (${d.city})`,
        text,
      }),
    }));
  }
  if (process.env.LEAD_WEBHOOK_URL) {
    tasks.push(fetch(process.env.LEAD_WEBHOOK_URL, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ ...d, receivedAt: new Date().toISOString() }) }));
  }
  if (!tasks.length) console.log(text); // dev fallback

  const results = await Promise.allSettled(tasks);
  if (tasks.length && results.every((r) => r.status === "rejected")) {
    return NextResponse.json({ ok: false, error: "Could not send. Please use WhatsApp instead." }, { status: 502 });
  }
  return NextResponse.json({ ok: true });
}
