
import twilio from "twilio";

const config = () => ({
  accountSid: process.env.TWILIO_ACCOUNT_SID,
  authToken: process.env.TWILIO_AUTH_TOKEN,
  from: process.env.TWILIO_FROM_NUMBER,
  to: process.env.TWILIO_TO_NUMBER,
});

const validPhone = (number) =>
  /^\+[1-9]\d{7,14}$/.test(number || "");

export function verifySms() {
  const c = config();

  const missing = [];

  if (!c.accountSid) missing.push("TWILIO_ACCOUNT_SID");
  if (!c.authToken) missing.push("TWILIO_AUTH_TOKEN");
  if (!validPhone(c.from)) missing.push("TWILIO_FROM_NUMBER");
  if (!validPhone(c.to)) missing.push("TWILIO_TO_NUMBER");

  if (missing.length) {
    return `SMS setup incomplete: ${missing.join(", ")}`;
  }

  return "SMS settings ready.";
}

const sendSms = async (body) => {
  const c = config();

  if (
    !c.accountSid ||
    !c.authToken ||
    !validPhone(c.from) ||
    !validPhone(c.to)
  ) {
    throw new Error("Twilio SMS configuration is incomplete.");
  }

  try {
    const client = twilio(c.accountSid, c.authToken);

    return await client.messages.create({
      from: c.from,
      to: c.to,
      body,
    });
  } catch (error) {
    console.error("Twilio SMS Error:", error.message);
    throw new Error(`SMS failed: ${error.message}`);
  }
};

export const notifyOwnerSms = ({
  name,
  email,
  message,
}) => {
  return sendSms(
    `New Portfolio Contact!

Name: ${name}
Email: ${email}

Message:
${message.slice(0, 900)}`
  );
};

export const testSms = () =>
  sendSms("Portfolio SMS test successful!");
