import { useFetch } from "../api";
import PageHead from "../components/PageHead.jsx";
import SmartImg from "../components/SmartImg.jsx";
import { site } from "../data/content.js";

// Resume ki picture(s): src/images/resume-1.jpg, resume-2.jpg ...
const found = import.meta.glob("../images/resume-*.jpg", { eager: true, import: "default" });
const bundled = Object.keys(found).sort().map((k) => found[k]);

export default function Resume() {
  const p = useFetch("/api/profile", {});
  // /admin se resume ki picture upload hui ho to wo, warna bundled picture
  const pics = p.resume && (p.resumeType || "").startsWith("image/") ? [p.resume] : bundled;
  return (
    <>
      <PageHead title="Resume" sub="Muhammad Tariq - MERN Stack Developer" />
      <section className="page rpage">
        <div className="rbtns">
          <a className="btn" href={site.cv} download>Download PDF</a>
        </div>
        {pics.map((src, i) => <SmartImg key={src} className="rimg" src={src} alt={"Resume page " + (i + 1)} />)}
      </section>
    </>
  );
}
