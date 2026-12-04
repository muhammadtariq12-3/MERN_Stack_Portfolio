import { useEffect } from "react";
import { useLocation, useNavigationType } from "react-router-dom";
import { site } from "../data/content";

const saved = {};
let currentKey;
const titles = { "/": "Home", "/about": "About", "/projects": "Projects", "/certificates": "Certificates", "/resume": "Resume", "/contact": "Contact", "/compose": "Compose email", "/admin": "Admin", "/admin/compose": "Admin email composer" };

// Naye page par upar se shuru; Back dabane par pehle wali scroll jagah wapas
export default function ScrollManager() {
  const loc = useLocation();
  const type = useNavigationType();
  currentKey = loc.key;

  useEffect(() => {
    const onScroll = () => { if (currentKey === loc.key) saved[loc.key] = window.scrollY; };
    addEventListener("scroll", onScroll, { passive: true });
    return () => removeEventListener("scroll", onScroll);
  }, [loc.key]);

  useEffect(() => {
    const y = type === "POP" ? saved[loc.key] || 0 : 0;
    window.scrollTo(0, y);
    if (y) [100, 400, 900].forEach((ms) => setTimeout(() => window.scrollTo(0, y), ms)); // content baad mein load hota hai
    const proj = site.projects.find((p) => loc.pathname === "/projects/" + p.slug);
    document.title = site.name + " | " + (proj ? proj.title : titles[loc.pathname] || "Portfolio");
  }, [loc.key]);
  return null;
}
