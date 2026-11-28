import { Router } from "express";
import multer from "multer";
import path from "path";
import fs from "fs";
import { fileURLToPath } from "url";
import { Profile, Certificate, Message } from "../models/index.js";
import {
  notifyOwner,
  notifyClient,
  testMail,
} from "../utils/mail.js";
import { notifyOwnerSms, testSms } from "../utils/sms.js";

const dir = path.join(path.dirname(fileURLToPath(import.meta.url)), "../uploads");
const upload = multer({
  storage: multer.diskStorage({
    destination: dir,
    filename: (q, f, cb) => cb(null, Date.now() + "-" + Math.round(Math.random() * 1e6) + path.extname(f.originalname)),
  }),
  limits: { fileSize: 10 * 1024 * 1024 },
});
const admin = (q, s, next) =>
  q.headers["x-admin-key"] && q.headers["x-admin-key"] === process.env.ADMIN_KEY
    ? next() : s.status(401).json({ error: "Invalid Admin Key. Please enter the correct key." });
const getProfile = async () => (await Profile.findOne()) || (await Profile.create({}));
const url = (f) => "/uploads/" + f.filename;
const r = Router();

r.get("/profile", async (q, s) => s.json(await getProfile()));
r.get("/certificates", async (q, s) => s.json(await Certificate.find().sort("-createdAt")));

r.post("/contact", async (q, s) => {
  try {
    const name = String((q.body && q.body.name) || "").trim().slice(0, 80);
    const email = String((q.body && q.body.email) || "").trim().slice(0, 120);
    const message = String((q.body && q.body.message) || "").trim().slice(0, 4000);
    if (!name || !email || !message) return s.status(400).json({ error: "All fields are required." });
    if (!/\S+@\S+\.\S+/.test(email)) return s.status(400).json({ error: "Please enter a valid email address." });

    await Message.create({ name, email, message });

    // Dono emails (aap ko details + client ko confirmation); ek fail ho to dusri phir bhi jati hai
    const [owner, client] = await Promise.allSettled([
      notifyOwner({ name, email, message }),
      notifyClient({ name, email, message }),
    ]);
    if (owner.status === "rejected") console.error("Owner email failed:", owner.reason && owner.reason.message);
    if (client.status === "rejected") console.error("Client email failed:", client.reason && client.reason.message);

    const delivery = { email: owner.status === "fulfilled", clientConfirmation: client.status === "fulfilled" };
    const failed = [!delivery.email && "owner email", !delivery.clientConfirmation && "confirmation email"].filter(Boolean);
    s.json({ ok: true, saved: true, delivery, warning: failed.length ? `Message saved, but ${failed.join(" and ")} could not be sent.` : null });
  } catch (e) {
    console.error("Contact route error:", e.message);
    s.status(500).json({ error: "Something went wrong on the server. Please try again." });
  }
});

r.get("/admin/check", admin, (q, s) => s.json({ ok: true }));
r.get("/admin/test-email", admin, async (q, s) => {
  try { await testMail(); s.json({ ok: true, message: "Test email bhej diya gaya: " + (process.env.MAIL_TO || process.env.SMTP_USER) }); }
  catch (e) { s.status(500).json({ error: e.message }); }
});
r.get("/admin/test-sms", admin, async (q, s) => {
  try { await testSms(); s.json({ ok: true, message: "Test SMS sent." }); }
  catch (e) { s.status(500).json({ error: e.message }); }
});
r.get("/admin/messages", admin, async (q, s) => s.json(await Message.find().sort("-createdAt")));
r.post("/admin/photo", admin, upload.single("file"), async (q, s) => {
  const p = await getProfile(); p.photo = url(q.file); await p.save(); s.json(p);
});
r.post("/admin/resume", admin, upload.single("file"), async (q, s) => {
  const p = await getProfile(); p.resume = url(q.file); p.resumeType = q.file.mimetype; await p.save(); s.json(p);
});
r.post("/admin/certificates", admin, upload.array("files", 10), async (q, s) =>
  s.json(await Certificate.insertMany(q.files.map((f) => ({ title: path.parse(f.originalname).name, image: url(f) }))))
);
r.delete("/admin/certificates/:id", admin, async (q, s) => {
  const c = await Certificate.findByIdAndDelete(q.params.id);
  if (c) fs.unlink(path.join(dir, path.basename(c.image)), () => { });
  s.json({ ok: true });
});
export default r;
