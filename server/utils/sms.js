import twilio from "twilio";

const config = () => ({
  accountSid: process.env.TWILIO_ACCOUNT_SID,
  authToken: process.env.TWILIO_AUTH_TOKEN,
  from: process.env.TWILIO_FROM_NUMBER,
  to: process.env.TWILIO_TO_NUMBER,
});

const validPhone = (number) => /^\+[1-9]\d{7,14}$/.test(number || "");

const missingConfig = (c) => {
  const missing = [];
  if (!c.accountSid) missing.push("TWILIO_ACCOUNT_SID");
  if (!c.authToken) missing.push("TWILIO_AUTH_TOKEN");
  if (!validPhone(c.from)) missing.push("TWILIO_FROM_NUMBER (E.164 format)");
  if (!validPhone(c.to)) missing.push("TWILIO_TO_NUMBER (E.164 format)");
  return missing;
};

export function verifySms() {
  const missing = missingConfig(config());
  return missing.length
    ? `⚠️ SMS setup incomplete: set ${missing.join(", ")} in server/.env.`
    : "✅ SMS settings ready.";
}

const sendSms = async (body) => {
  const c = config();
  const missing = missingConfig(c);
  if (missing.length) throw new Error(`SMS setup incomplete: ${missing.join(", ")}.`);

  try {
    await twilio(c.accountSid, c.authToken).messages.create({
      from: c.from,
      to: c.to,
      body,
    });
  } catch (error) {
    throw new Error(`Twilio SMS failed${error.code ? ` (${error.code})` : ""}: ${error.message}`);
  }
};

export const notifyOwnerSms = ({ name, email, message }) =>
  sendSms(
    `Portfolio contact from ${name} (${email}): ${message.slice(0, 900)}${
      message.length > 900 ? "… [message shortened; see Admin messages]" : ""
    }`,
  );

export const testSms = () => sendSms("Portfolio SMS test: Twilio notification setup is working.");
