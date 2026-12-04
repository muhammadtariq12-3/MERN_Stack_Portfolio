import { useEffect, useState } from "react";
import { Link, useLocation, useParams } from "react-router-dom";
import PageHead from "../components/PageHead.jsx";
import SmartImg from "../components/SmartImg.jsx";
import ProjectBrand from "../components/ProjectBrand.jsx";
import { site } from "../data/content";
import { absUrl, chromeUrl, copyText } from "../lib/browser";

const tabs = [["html", "HTML"], ["css", "CSS"], ["js", "JavaScript"]];
const devices = [["Desktop", "100%"], ["Tablet", "768px"], ["Mobile", "390px"]];

export default function ProjectDetail() {
  const { slug } = useParams();
  const loc = useLocation();
  const n = site.projects.length;
  const idx = site.projects.findIndex((x) => x.slug === slug);
  const p = site.projects[idx];
  const [tab, setTab] = useState("html");
  const [jsIdx, setJsIdx] = useState(0);
  const [code, setCode] = useState({}); // path -> text (undefined = load ho raha hai)
  const [copied, setCopied] = useState(false);
  const [linkCopied, setLinkCopied] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const [slow, setSlow] = useState(false);
  const [dev, setDev] = useState(0);
  const [run, setRun] = useState(0);
  const [built, setBuilt] = useState(!(p && p.app)); // static project: hamesha ready

  // MERN project: build kiya hua app maujood hai ya nahi (built.json)
  useEffect(() => {
    if (!p || !p.app) { setBuilt(true); return; }
    setBuilt(false);
    fetch(p.built).then((r) => (r.ok ? r.json() : null)).then((j) => setBuilt(!!(j && j.ok))).catch(() => setBuilt(false));
  }, [slug]);

  const liveSrc = !p ? "" : p.liveUrl || (p.app ? (built ? p.app + "index.html" : "") : p.demo + p.files.html);

  const fileFor = (k) => {
    const f = p && p.files[k];
    if (!f) return null;
    return Array.isArray(f) ? f[Math.min(jsIdx, f.length - 1)].file : f;
  };
  const path = p ? fileFor(tab) : null;

  useEffect(() => { setTab("html"); setJsIdx(0); }, [slug]);
  useEffect(() => {
    if (!p || !path || code[path] !== undefined) return;
    fetch(p.demo + path).then((r) => (r.ok ? r.text() : Promise.reject())).then((t) => setCode((c) => ({ ...c, [path]: t }))).catch(() => setCode((c) => ({ ...c, [path]: "Could not load the code." })));
  }, [slug, path]);

  // Demo der se load ho to batao (backup options hamesha dikhte hain)
  useEffect(() => {
    setLoaded(false); setSlow(false);
    if (!liveSrc) return;
    const t = setTimeout(() => setSlow(true), 8000);
    return () => clearTimeout(t);
  }, [slug, run, liveSrc]);

  // Card ke "Live Demo" button se seedha live section par
  useEffect(() => {
    if (loc.hash !== "#live") return;
    const t = setTimeout(() => { const el = document.getElementById("live"); if (el) el.scrollIntoView({ behavior: "smooth" }); }, 500);
    return () => clearTimeout(t);
  }, [slug, loc.hash]);

  if (!p) return (<><PageHead title="Project not found" sub="" backTo="/projects" /><section className="section container"><Link className="btn" to="/projects">All projects</Link></section></>);

  const portfolioLiveUrl = "/projects/" + p.slug + "#live";
  const text = code[path];
  const copy = () => text && copyText(text).then((ok) => { if (ok) { setCopied(true); setTimeout(() => setCopied(false), 1500); } });
  const copyLink = () => copyText(liveSrc ? absUrl(liveSrc) : window.location.href).then((ok) => { if (ok) { setLinkCopied(true); setTimeout(() => setLinkCopied(false), 1800); } });
  const viewPic = () => window.dispatchEvent(new CustomEvent("lightbox", { detail: { image: p.preview, iframe: liveSrc, title: p.title } }));
  const scrollToLive = () => document.getElementById("live")?.scrollIntoView({ behavior: "smooth" });
  const prev = site.projects[(idx - 1 + n) % n];
  const next = site.projects[(idx + 1) % n];

  // Live demo ke andar ke links/forms se browser ki history kharab na ho (Back sahi chalay)
  const fixFrame = (e) => {
    setLoaded(true);
    try {
      const doc = e.currentTarget.contentDocument;
      if (!doc) return;
      doc.addEventListener("submit", (ev) => ev.preventDefault());
      doc.addEventListener("click", (ev) => {
        const a = ev.target.closest && ev.target.closest("a");
        if (!a) return;
        const h = a.getAttribute("href") || "";
        if (a.hasAttribute("data-portfolio-back")) {
          a.target = "_top";
          return;
        } else if (h.startsWith("#")) {
          ev.preventDefault();
          let el = null;
          try { el = h.length > 1 ? doc.querySelector(h) : null; } catch (err) { /* ignore */ }
          if (el) el.scrollIntoView({ behavior: "smooth" }); else doc.defaultView.scrollTo({ top: 0, behavior: "smooth" });
        } else if (h) { a.target = "_blank"; a.rel = "noopener"; }
      });
    } catch (err) { /* ignore */ }
  };

  return (
    <>
      <PageHead title={p.title} sub={p.kind ? "Case study · " + p.kind : "Case study: design, code and live demo"} backTo="/projects" />
      <section className="section container pdetail">
        <div className="pmeta">
          <div className="tags">{p.tags.map((t) => <span key={t}>{t}</span>)}</div>
          <div className="sbtns">
            <button type="button" className="btn" onClick={scrollToLive}>See live demo ↓</button>
            <a className="btn ghost" href={p.source} download>Download source (backup)</a>
          </div>
        </div>
        <p className="lead">{p.desc}</p>
        <div className="project-detail-showcase">
          <SmartImg className="pshot" src={p.preview} alt={p.title + " design"} />
          <ProjectBrand />
        </div>
        <p className="hint center">Scroll inside the picture to see the full design.</p>

        {p.facts && <div className="facts">{p.facts.map(([v, l]) => <div key={l}><b>{v}</b><span>{l}</span></div>)}</div>}
        {p.features && (
          <>
            <h2 className="sub-h">What I built</h2>
            <div className="feat">{p.features.map(([t, d]) => <div className="card" key={t}><h4>{t}</h4><p>{d}</p></div>)}</div>
          </>
        )}
        {p.architecture && (
          <>
            <h2 className="sub-h">Architecture</h2>
            {p.architecture.map((row, r) => (
              <div className="arch" key={r}>
                {row.map((x, i) => <span key={x} className="archi">{x}{r === 0 && i < row.length - 1 && <i>→</i>}</span>)}
              </div>
            ))}
          </>
        )}
        {p.routes && (
          <>
            <h2 className="sub-h">Pages &amp; routes</h2>
            <div className="rgroups">
              {p.routes.map(([g, list]) => (
                <div key={g} className="rgroup"><h4>{g} <em>{list.length}</em></h4><div className="rchips">{list.map((x) => <span key={x}>{x}</span>)}</div></div>
              ))}
            </div>
          </>
        )}

        <h2 className="sub-h">Code</h2>
        <div className="codebox">
          <div className="ctabs">
            {tabs.map(([k, l]) => <button type="button" key={k} className={tab === k ? "on" : ""} onClick={() => setTab(k)}>{l}</button>)}
            {tab === "js" && Array.isArray(p.files.js) && (
              <select className="fsel" value={jsIdx} onChange={(e) => setJsIdx(Number(e.target.value))} aria-label="Choose a file">
                {p.files.js.map((f, i) => <option key={f.file} value={i}>{f.label}</option>)}
              </select>
            )}
            <button type="button" className="copy" onClick={copy}>{copied ? "Copied ✓" : "Copy"}</button>
          </div>
          <pre><code>{path === null ? "This project does not use " + tabs.find(([k]) => k === tab)[1] + "." : text === undefined ? "Loading…" : text}</code></pre>
        </div>

        <h2 className="sub-h" id="live">Live demo</h2>
        <div className="demo-bar">
          <div className="seg">{devices.map(([l], i) => <button type="button" key={l} className={dev === i ? "on" : ""} onClick={() => setDev(i)}>{l}</button>)}</div>
          <div className="seg">
            <button type="button" onClick={() => setRun(run + 1)} disabled={!liveSrc}>↻ Reload</button>
            {liveSrc && <a href={liveSrc} target="_blank" rel="noopener noreferrer">Open in new tab ↗</a>}
          </div>
        </div>
        <div className="live-frame">
          {liveSrc ? (
            <>
              {!loaded && <span className="spinner big abs" />}
              <div className="device" style={{ maxWidth: devices[dev][1] }}>
                <iframe key={run} src={liveSrc} title={p.title + " live demo"} loading="lazy" onLoad={fixFrame} />
              </div>
            </>
          ) : (
            <div className="empty-demo">
              <b>The live app is not published yet</b>
              <span>Add your deployed link as <code>liveUrl</code> in <code>content.js</code>, or build the demo into this portfolio once:</span>
              <code>npm run demo:zarkhaiz</code>
              <span>Until then use the backup options below: the full source code is included.</span>
            </div>
          )}
        </div>
        <div className="backup">
          <h4>Backup options</h4>
          {liveSrc && <a className="btn sm" href={absUrl(portfolioLiveUrl)}>Open in browser ↗</a>}
          {liveSrc && <a className="btn sm ghost" href={chromeUrl(portfolioLiveUrl)} title="Opens the Chrome app on Android and iPhone; on a computer it opens in this tab">Open in Chrome</a>}
          <button type="button" className="btn sm ghost" onClick={copyLink}>{linkCopied ? "Link copied ✓" : liveSrc ? "Copy live link" : "Copy page link"}</button>
          <a className="btn sm ghost" href={p.source} download>Download source code (.zip)</a>
          <button type="button" className="btn sm ghost" onClick={viewPic}>View full project</button>
        </div>
        <p className="hint">Preview blocked or not showing in your browser? Use any backup option above.{slow && !loaded ? " The demo is taking long to load." : ""}</p>

        <div className="pnav">
          <Link to={"/projects/" + prev.slug}>← {prev.title}</Link>
          <Link to={"/projects/" + next.slug}>{next.title} →</Link>
        </div>
      </section>
    </>
  );
}
