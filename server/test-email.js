
import "dotenv/config";
import nodemailer from "nodemailer";

const port = Number(process.env.SMTP_PORT || 465);

const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST || "smtp.gmail.com",
  port,
  secure: port === 465,
  auth: {
    user: process.env.SMTP_USER,
    pass: (process.env.SMTP_PASS || "").replace(/\s+/g, ""),
  },
});

try {
  await transporter.verify();
  console.log("SMTP login successful");

  const result = await transporter.sendMail({
    from: `"Portfolio" <${process.env.SMTP_USER}>`,
    to: process.env.MAIL_TO || process.env.SMTP_USER,
    subject: "Portfolio Email Test",
    text: "Test email from my MERN portfolio.",
  });

  console.log("Email accepted:", result.messageId);
  console.log("Accepted recipients:", result.accepted);
} catch (error) {
  console.log("Email error code:", error.code);
  console.log("Email error:", error.message);
}
