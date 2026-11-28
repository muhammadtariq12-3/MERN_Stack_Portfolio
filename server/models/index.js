import mongoose from "mongoose";
const m = (name, def) => mongoose.model(name, new mongoose.Schema(def, { timestamps: true }));
export const Profile = m("Profile", { photo: String, resume: String, resumeType: String });
export const Certificate = m("Certificate", { title: String, image: String });
export const Message = m("Message", { name: String, email: String, message: String });
