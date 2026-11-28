import nodemailer from "nodemailer";

const OWNER = {
  name: process.env.OWNER_NAME || "Muhammad Tariq",
  title: process.env.OWNER_TITLE || "MERN Stack Developer",
  phone: process.env.OWNER_PHONE || "+92 321 3986089",
  whatsapp: process.env.OWNER_WHATSAPP || "https://wa.me/923213986089",
};
const siteUrl = () => (process.env.SITE_URL || "http://localhost:5173").replace(/\/$/, "");

const cfg = () => {
  const { SMTP_HOST = "smtp.gmail.com", SMTP_PORT = "465", SMTP_USER, SMTP_PASS, MAIL_TO } = process.env;
  return { host: SMTP_HOST, port: Number(SMTP_PORT), user: SMTP_USER, pass: (SMTP_PASS || "").replace(/\s+/g, ""), to: MAIL_TO || SMTP_USER };
};
const notSet = (c) => !c.user || !c.pass;

const hint = (e) => {
  if (e.code === "EAUTH") return "Gmail login reject hua. SMTP_USER aur Gmail App Password (16 digit) check karein.";
  if (["ECONNECTION", "ETIMEDOUT", "ESOCKET", "ECONNREFUSED", "EDNS"].includes(e.code)) return "Gmail se connection nahi ho saka. Internet, firewall aur SMTP_PORT (465 ya 587) check karein.";
  return e.message;
};
const make = (c) => nodemailer.createTransport({
  host: c.host, port: c.port, secure: c.port === 465,
  auth: { user: c.user, pass: c.pass },
  connectionTimeout: 10000, greetingTimeout: 10000, socketTimeout: 15000,
});

// ---------- helpers ----------
const esc = (s = "") => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const oneLine = (s = "", n = 80) => String(s).replace(/\s+/g, " ").trim().slice(0, n);
const safeName = (s) => oneLine(s, 60).replace(/["<>@\\]/g, "") || "Visitor";
const when = () => new Date().toLocaleString("en-GB", { timeZone: "Asia/Karachi", dateStyle: "medium", timeStyle: "short" }) + " (PKT)";
const multi = (s) => esc(s).replace(/\r?\n/g, "<br>");

const shell = (kicker, title, body, footer) => `<!doctype html><html><body style="margin:0;padding:24px 12px;background:#eef0f8;font-family:Arial,Helvetica,sans-serif;color:#1b1f3b">
<table role="presentation" width="100%" cellspacing="0" cellpadding="0"><tr><td align="center">
<table role="presentation" width="100%" style="max-width:600px;background:#ffffff;border-radius:14px;overflow:hidden" cellspacing="0" cellpadding="0">
<tr><td style="padding:24px 28px;background:#6d5dfc;background-image:linear-gradient(135deg,#7c6cff,#22d3ee);color:#ffffff">
<div style="font-size:11px;letter-spacing:.12em;text-transform:uppercase;opacity:.9">${esc(kicker)}</div>
<div style="font-size:22px;font-weight:700;margin-top:6px">${esc(title)}</div></td></tr>
<tr><td style="padding:26px 28px;font-size:15px;line-height:1.6">${body}</td></tr>
<tr><td style="padding:14px 28px;background:#f6f7fc;color:#6b7090;font-size:12px">${footer}</td></tr>
</table></td></tr></table></body></html>`;
const btn = (href, label, solid = true) => `<a href="${esc(href)}" style="display:inline-block;margin:16px 8px 0 0;padding:11px 22px;border-radius:999px;font-size:14px;font-weight:700;text-decoration:none;${solid ? "background:#6d5dfc;color:#ffffff" : "background:#ffffff;color:#6d5dfc;border:1px solid #6d5dfc"}">${esc(label)}</a>`;
const quote = (m) => `<div style="background:#f4f5fd;border-left:4px solid #7c6cff;padding:14px 16px;border-radius:8px;font-size:15px">${multi(m)}</div>`;

// ---------- email designs (functions return mail options; easy to test) ----------
export function ownerMail({ name, email, message }) {
  const n = safeName(name);
  const first = n.split(" ")[0];
  const t = when();
  const recipient = cfg().to;
  const html = shell("Portfolio contact form", `New message from ${n}`,
    `<table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="margin-bottom:18px">
      <tr><td style="padding:9px 0;color:#6b7090;width:90px;border-bottom:1px solid #eceefb">Name</td><td style="padding:9px 0;border-bottom:1px solid #eceefb"><b>${esc(n)}</b></td></tr>
      <tr><td style="padding:9px 0;color:#6b7090;border-bottom:1px solid #eceefb">From</td><td style="padding:9px 0;border-bottom:1px solid #eceefb"><a href="mailto:${esc(email)}" style="color:#6d5dfc">${esc(email)}</a></td></tr>
      <tr><td style="padding:9px 0;color:#6b7090;border-bottom:1px solid #eceefb">To</td><td style="padding:9px 0;border-bottom:1px solid #eceefb"><a href="mailto:${esc(recipient)}" style="color:#6d5dfc">${esc(recipient)}</a></td></tr>
      <tr><td style="padding:9px 0;color:#6b7090;border-bottom:1px solid #eceefb">Received</td><td style="padding:9px 0;border-bottom:1px solid #eceefb">${esc(t)}</td></tr></table>
     <div style="color:#6b7090;font-size:13px;margin-bottom:8px">Message</div>${quote(message)}
     ${btn(`mailto:${email}?subject=${encodeURIComponent("Portfolio inquiry")}`, `Reply to ${first}`)}${btn(siteUrl() + "/admin", "Open admin inbox", false)}`,
    "Press Reply and your answer goes straight to " + esc(first) + ". This message is also saved in your admin inbox.");
  const text = `New message from ${n}\n\nName: ${n}\nFrom: ${email}\nTo: ${recipient}\nReceived: ${t}\n\nMessage:\n${message}\n\nReply directly to this email to answer ${first}.`;
  return { subject: "Portfolio inquiry", text, html, replyTo: { name: n, address: email }, fromName: `${n} (via Portfolio)` };
}

export function clientMail({ name, email, message }) {
  const n = safeName(name);
  const first = n.split(" ")[0];
  const html = shell(OWNER.name, `Thanks ${first}, I received your message`,
    `<p style="margin:0 0 14px">I will reply as soon as possible. Here is a copy of what you sent:</p>${quote(message)}
     <p style="margin:18px 0 0;font-size:14px">In a hurry? WhatsApp me on <a href="${esc(OWNER.whatsapp)}" style="color:#6d5dfc">${esc(OWNER.phone)}</a> or just reply to this email.</p>`,
    `${esc(OWNER.name)} &middot; ${esc(OWNER.title)} &middot; Lahore, Pakistan`);
  const text = `Hi ${first},\n\nThanks for contacting me. I received your message and will reply as soon as possible.\n\nYour message:\n${message}\n\nIn a hurry? WhatsApp: ${OWNER.phone} (${OWNER.whatsapp})\n\n${OWNER.name}\n${OWNER.title}`;
  return { subject: `Thanks ${first}, I received your message`, text, html, to: email, fromName: OWNER.name };
}

// ---------- sending ----------
export async function verifyMail() {
  const c = cfg();
  if (notSet(c)) return "Email setup adhoora hai: SMTP_USER aur SMTP_PASS check karein.";
  try { await make(c).verify(); return `Email ready: ${c.user}`; } catch (e) { return "Email setup mein masla: " + hint(e); }
}

export async function sendMail({ subject, text, html, replyTo, to, fromName = "Portfolio" }) {
  const c = cfg();
  if (notSet(c)) throw new Error("Email setup adhoora hai (.env mein SMTP_USER aur SMTP_PASS bharein).");
  try {
    await make(c).sendMail({ from: { name: fromName, address: c.user }, to: to || c.to, replyTo, subject, text, html });
  } catch (e) { throw new Error(hint(e)); }
}

export const notifyOwner = (data) => sendMail(ownerMail(data));
export const notifyClient = (data) => sendMail(clientMail(data));
export const testMail = () => sendMail({ subject: "Portfolio: test email", text: "Email setup sahi chal raha hai.", html: shell("Portfolio", "Email setup is working", "<p style='margin:0'>If you can read this, contact-form emails will reach you.</p>", "Test email from your portfolio admin page.") });
