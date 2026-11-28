import { useFetch } from "../api";
import BackButton from "../components/BackButton.jsx";
import SmartImg from "../components/SmartImg.jsx";

// Resume ki picture(s): src/images/resume-1.jpg, resume-2.jpg ...
const found = import.meta.glob("../images/resume-*.jpg", { eager: true, import: "default" });
const bundled = Object.keys(found).sort().map((k) => found[k]);

export default function Resume() {
  const p = useFetch("/api/profile", {});
  // /admin se resume ki picture upload hui ho to wo, warna bundled picture
  const pics = p.resume && (p.resumeType || "").startsWith("image/") ? [p.resume] : bundled;
  return (
    <section className="page rpage">
      <div className="rtop"><BackButton /></div>
      {pics.map((src, i) => <SmartImg key={src} className="rimg" src={src} alt={"Resume page " + (i + 1)} />)}
    </section>
  );
}
