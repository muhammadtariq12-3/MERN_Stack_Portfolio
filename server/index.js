import "dotenv/config";
import express from "express";
import cors from "cors";
import mongoose from "mongoose";
import path from "path";
import { fileURLToPath } from "url";
import api from "./routes/api.js";
import { verifyMail } from "./utils/mail.js";
import { verifySms } from "./utils/sms.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
process.on("unhandledRejection", (e) => console.error("Unhandled rejection:", e && e.message ? e.message : e)); // server crash na ho
const app = express();
app.use(cors());
app.use(express.json());
app.use("/uploads", express.static(path.join(__dirname, "uploads")));
app.use("/api", api);

const clientDist = path.join(__dirname, "../client/dist");
app.use(express.static(clientDist));
app.get("*", (q, s, next) => {
  if (q.path.startsWith("/api/")) return next();
  s.sendFile(path.join(clientDist, "index.html"));
});

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log("MongoDB connected successfully");

    app.listen(process.env.PORT || 5000, () => {
      console.log("Server chal gaya: port " + (process.env.PORT || 5000));
      verifyMail().then(console.log); // email setup check
      console.log(verifySms());
    });
  })
  .catch((error) => {
    console.error("MongoDB connection failed:", error.message);
  });
