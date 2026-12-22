// Receives the website enquiry form and emails it to you.
// Run on your own server:  cd server && npm install && node --env-file=.env contact-server.mjs
// Then set NEXT_PUBLIC_FORM_ENDPOINT to its address and rebuild the site.
//
// With no SMTP settings it runs in "dry run" mode: it checks and logs enquiries
// but sends nothing, and replies with an error so the site never claims success.

import http from "node:http";
import nodemailer from "nodemailer";

const {
  PORT = "8787",
  ALLOWED_ORIGIN = "",
  SMTP_HOST, SMTP_PORT = "465", SMTP_SECURE = "true", SMTP_USER, SMTP_PASS,
  MAIL_TO, MAIL_FROM,
} = process.env;

const configured = Boolean(SMTP_HOST && SMTP_USER && SMTP_PASS && MAIL_TO && MAIL_FROM);
const transport = configured
  ? nodemailer.createTransport({
      host: SMTP_HOST,
      port: Number(SMTP_PORT),
      secure: SMTP_SECURE !== "false",
      auth: { user: SMTP_USER, pass: SMTP_PASS },
    })
  : null;

// Very small rate limit: 5 enquiries per address per 10 minutes
const hits = new Map();
function limited(ip) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < 10 * 60 * 1000);
  recent.push(now);
  hits.set(ip, recent);
  return recent.length > 5;
}

const clip = (v, n) => String(v ?? "").trim().slice(0, n);
const emailOk = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);

function cors(req, res) {
  const origin = req.headers.origin;
  if (ALLOWED_ORIGIN && origin === ALLOWED_ORIGIN) {
    res.setHeader("Access-Control-Allow-Origin", origin);
    res.setHeader("Vary", "Origin");
  }
  res.setHeader("Access-Control-Allow-Methods", "POST, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type, Accept");
}

function send(res, status, body) {
  res.writeHead(status, { "Content-Type": "application/json" });
  res.end(JSON.stringify(body));
}

const server = http.createServer(async (req, res) => {
  cors(req, res);
  if (req.method === "OPTIONS") return send(res, 204, {});
  if (req.method !== "POST") return send(res, 405, { error: "Method not allowed" });
  if (ALLOWED_ORIGIN && req.headers.origin !== ALLOWED_ORIGIN) return send(res, 403, { error: "Origin not allowed" });

  const ip = req.headers["x-forwarded-for"]?.toString().split(",")[0].trim() || req.socket.remoteAddress || "unknown";
  if (limited(ip)) return send(res, 429, { error: "Too many messages. Please try again later." });

  let raw = "";
  for await (const chunk of req) {
    raw += chunk;
    if (raw.length > 20_000) return send(res, 413, { error: "Message too large" });
  }
  let data;
  try { data = JSON.parse(raw); } catch { return send(res, 400, { error: "Invalid JSON" }); }

  const name = clip(data.name, 120);
  const email = clip(data.email, 200);
  const message = clip(data.message, 5000);
  const organisation = clip(data.organisation, 160);
  const phone = clip(data.phone, 40);
  const topics = Array.isArray(data.topics) ? data.topics.map((t) => clip(t, 100)).slice(0, 12) : [];
  if (!name || !emailOk(email) || !message) return send(res, 422, { error: "Name, a valid email and a message are required." });

  const lines = [`Name: ${name}`];
  if (organisation) lines.push(`Organisation: ${organisation}`);
  lines.push(`Email: ${email}`);
  if (phone) lines.push(`Phone: ${phone}`);
  if (topics.length) lines.push(`Interested in: ${topics.join(", ")}`);
  lines.push("", message);
  const text = lines.join("\n");

  if (!transport) {
    console.log("[dry run] enquiry received, not sent because SMTP is not configured:\n" + text + "\n");
    return send(res, 503, { error: "Mail is not configured on the server." });
  }
  try {
    await transport.sendMail({
      from: MAIL_FROM,
      to: MAIL_TO,
      replyTo: `${name} <${email}>`,
      subject: `Website enquiry from ${name}`,
      text,
    });
    return send(res, 200, { ok: true });
  } catch (err) {
    console.error("Send failed:", err.message);
    return send(res, 502, { error: "Could not send the message." });
  }
});

server.listen(Number(PORT), () => console.log(`Contact endpoint on :${PORT} (${configured ? "sending mail" : "dry run"})`));
