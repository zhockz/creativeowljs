import { SITE } from "@/lib/site";

/**
 * POST /api/contact
 * Receives the contact form (JSON), then sends two emails through Resend (https://resend.com):
 *   1. the inquiry to Creative Owl (CONTACT_TO), with Reply-To set to the customer
 *   2. a thank-you confirmation to the customer, from CONTACT_FROM
 *
 * Environment variables (set in Vercel → Project → Settings → Environment Variables):
 *   RESEND_API_KEY  required  API key from resend.com (never commit it to the code)
 *   CONTACT_TO      optional  where inquiries go            (default: SITE.formEmail)
 *   CONTACT_FROM    optional  sender for both emails        (default: "Creative Owl <info@creative-owl.com>")
 * The sender's domain (creative-owl.com) must be verified in Resend first.
 */

export const runtime = "nodejs";

const SERVICES = ["Photography", "Videography", "Website Design & Development"] as const;
const LIMITS = { name: 100, email: 200, phone: 40, budget: 60, message: 5000 };
const EMAIL_RE = /^[^\s@<>()[\]\\,;:"]+@[^\s@<>()[\]\\,;:"]+\.[^\s@<>()[\]\\,;:"]{2,}$/;

type Inquiry = { name: string; email: string; phone: string; budget: string; services: string[]; message: string };

const esc = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
const clean = (v: unknown, max: number) => (typeof v === "string" ? v.replace(/\r/g, "").trim().slice(0, max) : "");
const oneLine = (s: string) => s.replace(/[\n\t]+/g, " ");

function json(body: object, status = 200) {
  return Response.json(body, { status });
}

/** Validates and normalises the submitted fields. Returns an error message or the inquiry. */
function parse(body: Record<string, unknown>): Inquiry | string {
  const name = oneLine(clean(body.name, LIMITS.name));
  const email = oneLine(clean(body.email, LIMITS.email));
  const phone = oneLine(clean(body.phone, LIMITS.phone));
  const budget = oneLine(clean(body.budget, LIMITS.budget)) || "Not sure yet";
  const message = clean(body.message, LIMITS.message);
  const services = Array.isArray(body.services)
    ? body.services.filter((s): s is string => typeof s === "string" && (SERVICES as readonly string[]).includes(s))
    : [];

  if (!name) return "Please enter your name.";
  if (!EMAIL_RE.test(email)) return "Please enter a valid email address.";
  if (!services.length) return "Please choose at least one service you're interested in.";
  if (message.length < 2) return "Please tell us a little about your project.";
  return { name, email, phone, budget, services, message };
}

/* ---------- email templates (inline styles for email clients) ---------- */
const RED = "#E5202E";

function shell(title: string, inner: string) {
  return `<!DOCTYPE html><html><body style="margin:0;background:#f4f4f5;padding:24px 12px;font-family:Arial,Helvetica,sans-serif;color:#18181b">
<table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:600px;margin:0 auto;background:#ffffff;border-radius:14px;overflow:hidden">
<tr><td style="background:#0B0B0C;padding:22px 28px">
  <img src="${SITE.url}/assets/icons/icon-192.png" width="40" height="40" alt="" style="vertical-align:middle;border-radius:8px">
  <span style="vertical-align:middle;font-size:22px;font-weight:bold;color:#ffffff;margin-left:10px">Creative <span style="color:${RED}">Owl</span></span>
</td></tr>
<tr><td style="height:4px;background:${RED}"></td></tr>
<tr><td style="padding:28px">
  <h1 style="margin:0 0 16px;font-size:22px;color:#0B0B0C">${title}</h1>
  ${inner}
</td></tr>
<tr><td style="padding:18px 28px;background:#fafafa;color:#71717a;font-size:12px;border-top:1px solid #eee">
  Creative Owl · Photography · Videography · Web Design &amp; Development<br>
  <a href="${SITE.url}" style="color:${RED};text-decoration:none">${SITE.url.replace("https://", "")}</a> · ${SITE.publicEmail}
</td></tr>
</table></body></html>`;
}

function rows(q: Inquiry) {
  const r = (k: string, v: string) =>
    `<tr><td style="padding:8px 12px;background:#fafafa;font-weight:bold;width:150px;border-bottom:1px solid #eee;vertical-align:top">${k}</td>` +
    `<td style="padding:8px 12px;border-bottom:1px solid #eee">${v}</td></tr>`;
  return `<table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="border:1px solid #eee;border-radius:8px;border-collapse:separate;font-size:14px">
${r("Name", esc(q.name))}
${r("Email", `<a href="mailto:${esc(q.email)}" style="color:${RED}">${esc(q.email)}</a>`)}
${r("Phone / WhatsApp", esc(q.phone || "—"))}
${r("Services", esc(q.services.join(", ")))}
${r("Budget", esc(q.budget))}
${r("Message", esc(q.message).replace(/\n/g, "<br>"))}
</table>`;
}

function ownerEmail(q: Inquiry) {
  const html = shell(
    "New inquiry from the website",
    `<p style="margin:0 0 16px;font-size:15px">You've received a new inquiry. Reply to this email to answer <b>${esc(q.name)}</b> directly.</p>${rows(q)}`,
  );
  const text =
    `New inquiry from the Creative Owl website\n\nName: ${q.name}\nEmail: ${q.email}\nPhone / WhatsApp: ${q.phone || "-"}\n` +
    `Services: ${q.services.join(", ")}\nBudget: ${q.budget}\n\nMessage:\n${q.message}\n`;
  return { subject: `New inquiry: ${q.services.join(", ")} — ${q.name}`, html, text };
}

function customerEmail(q: Inquiry) {
  const first = q.name.split(" ")[0];
  const html = shell(
    `Thank you, ${esc(first)}! 🦉`,
    `<p style="margin:0 0 14px;font-size:15px;line-height:1.6">We've received your inquiry and our team is already looking at it.
We'll get back to you as soon as possible with ideas and a free quote.</p>
<p style="margin:0 0 20px;font-size:15px;line-height:1.6">If you'd like to add anything about your project, simply reply to this email.</p>
<p style="margin:0 0 10px;font-size:13px;color:#71717a">Here's a copy of what you sent us:</p>
${rows(q)}
<p style="margin:22px 0 0;font-size:15px">Talk soon!<br><b>The Creative Owl Team</b><br><span style="color:${RED}">We capture. We create. We code.</span></p>`,
  );
  const text =
    `Thank you, ${first}!\n\nWe've received your inquiry and our team is already looking at it. ` +
    `We'll get back to you as soon as possible with ideas and a free quote.\n\nIf you'd like to add anything, simply reply to this email.\n\n` +
    `Your message:\n${q.message}\n\nTalk soon!\nThe Creative Owl Team\n${SITE.url}`;
  return { subject: "We've received your inquiry — Creative Owl", html, text };
}

async function send(key: string, payload: Record<string, unknown>) {
  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  if (!res.ok) throw new Error(`Resend ${res.status}: ${(await res.text()).slice(0, 300)}`);
  return res.json() as Promise<{ id: string }>;
}

export async function POST(req: Request) {
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return json({ ok: false, error: "Invalid request." }, 400);
  }

  // Spam traps: hidden field filled in, or form sent impossibly fast → pretend success, send nothing.
  const elapsed = Number(body.elapsed);
  if (clean(body.website, 200) || (Number.isFinite(elapsed) && elapsed < 2500)) {
    return json({ ok: true });
  }

  const q = parse(body);
  if (typeof q === "string") return json({ ok: false, error: q }, 422);

  const key = process.env.RESEND_API_KEY;
  if (!key) {
    console.error("[contact] RESEND_API_KEY is not set");
    return json({ ok: false, error: "Our contact form isn't available right now. Please email us instead." }, 503);
  }
  const to = process.env.CONTACT_TO || SITE.formEmail;
  const from = process.env.CONTACT_FROM || `Creative Owl <${SITE.publicEmail}>`;

  // 1. Inquiry to Creative Owl — this one must succeed.
  try {
    const m = ownerEmail(q);
    await send(key, { from, to: [to], reply_to: q.email, subject: m.subject, html: m.html, text: m.text });
  } catch (err) {
    console.error("[contact] owner email failed", err);
    return json({ ok: false, error: "Sorry, your message couldn't be sent. Please try again or email us directly." }, 502);
  }

  // 2. Thank-you to the customer — the inquiry already arrived, so a failure here is only logged.
  try {
    const m = customerEmail(q);
    await send(key, { from, to: [q.email], reply_to: SITE.publicEmail, subject: m.subject, html: m.html, text: m.text });
  } catch (err) {
    console.error("[contact] confirmation email failed", err);
  }

  return json({ ok: true });
}
