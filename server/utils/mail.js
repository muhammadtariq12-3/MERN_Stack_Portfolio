
import nodemailer from "nodemailer";

const OWNER = {
  name: process.env.OWNER_NAME || "Muhammad Tariq",
  title: process.env.OWNER_TITLE || "MERN Stack Developer",
  phone: process.env.OWNER_PHONE || "",
  whatsapp: process.env.OWNER_WHATSAPP || "",
};

const config = () => ({
  host: process.env.SMTP_HOST || "smtp.gmail.com",
  port: Number(process.env.SMTP_PORT || 465),
  user: process.env.SMTP_USER,
  pass: (process.env.SMTP_PASS || "").replace(/\s/g, ""),
  to: process.env.MAIL_TO || process.env.SMTP_USER,
});

const transporter = () => {
  const c = config();

  if (!c.user || !c.pass || !c.to) {
    throw new Error("SMTP_USER, SMTP_PASS and MAIL_TO are required.");
  }

  return nodemailer.createTransport({
    host: c.host,
    port: c.port,
    secure: c.port === 465,
    auth: {
      user: c.user,
      pass: c.pass,
    },
    connectionTimeout: 15000,
    greetingTimeout: 15000,
    socketTimeout: 20000,
  });
};

export const mailRecipient = () => config().to;

export async function verifyMail() {
  try {
    await transporter().verify();
    return "Email SMTP connection successful.";
  } catch (error) {
    return `Email setup failed: ${error.message}`;
  }
}

export async function sendMail({
  subject,
  text,
  html,
  replyTo,
  to,
  fromName = OWNER.name,
  attachments,
}) {
  const c = config();

  try {
    const info = await transporter().sendMail({
      from: {
        name: fromName,
        address: c.user,
      },
      to: to || c.to,
      replyTo,
      subject,
      text,
      html,
      attachments,
    });

    return info;
  } catch (error) {
    console.error("Email sending failed:", error.message);
    throw new Error(`Email sending failed: ${error.message}`);
  }
}

export async function notifyOwner({
  name,
  email,
  message,
  subject,
  attachments,
}) {
  return sendMail({
    to: config().to,
    fromName: OWNER.name,
    replyTo: {
      name,
      address: email,
    },
    subject: subject || `New Portfolio Message from ${name}`,
    attachments,
    text: `
New Portfolio Contact

Name: ${name}
Email: ${email}

Message:
${message}
    `,
    html: `
      <h2>New Portfolio Message</h2>
      <p><b>Name:</b> ${name}</p>
      <p><b>Email:</b> ${email}</p>
      <h3>Message:</h3>
      <p>${String(message).replace(/\n/g, "<br>")}</p>
    `,
  });
}

export async function notifyClient({
  name,
  email,
  message,
}) {
  return sendMail({
    to: email,
    fromName: OWNER.name,
    subject: `Thanks ${name}, I received your message`,
    text: `
Hi ${name},

Thank you for contacting me.
I received your message and will reply as soon as possible.

Your message:
${message}

Regards,
${OWNER.name}
${OWNER.title}
${OWNER.phone}
    `,
    html: `
      <h2>Thank you, ${name}!</h2>
      <p>I received your message and will reply as soon as possible.</p>
      <h3>Your message:</h3>
      <p>${String(message).replace(/\n/g, "<br>")}</p>
      <p>Regards,<br>${OWNER.name}<br>${OWNER.title}</p>
    `,
  });
}

export async function testMail() {
  return sendMail({
    subject: "Portfolio Email Test",
    text: "Your portfolio email system is working.",
    html: "<h2>Email setup successful!</h2><p>Your portfolio email system is working.</p>",
  });
}
