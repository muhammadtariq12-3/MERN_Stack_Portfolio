import { Link } from "react-router-dom";
import SmartImg from "./SmartImg.jsx";
import CountUp from "./CountUp.jsx";
import { site, liveLink } from "../data/content";

export const Stats = () => (
  <div className="stats">{site.stats.map(([n, l]) => <div key={l}><b><CountUp value={n} /></b><span>{l}</span></div>)}</div>
);

const openCert = (c) => window.dispatchEvent(new CustomEvent("lightbox", { detail: c }));

// Project: picture side par, text dusri side
export const projectSlides = (list) =>
  list.map((p) => ({
    key: p.slug,
    node: (
      <div className="sitem">
        <Link to={"/projects/" + p.slug} className="smedia proj" aria-label={p.title}>
          <SmartImg src={p.preview} alt={p.title} />
        </Link>
        <div className="stext">
          <span className="kicker">{p.kind ? "Project · " + p.kind : "Project"}</span>
          <h3>{p.title}</h3>
          <p>{p.desc}</p>
          <div className="tags">{p.tags.map((t) => <span key={t}>{t}</span>)}</div>
          <div className="sbtns">
            <Link className="btn" to={"/projects/" + p.slug}>Code &amp; Details</Link>
            {p.liveUrl || !p.app ? (
              <a className="btn ghost" href={liveLink(p)} target="_blank" rel="noopener noreferrer">Live Demo</a>
            ) : (
              <Link className="btn ghost" to={"/projects/" + p.slug + "#live"}>Live Demo</Link>
            )}
          </div>
        </div>
      </div>
    ),
  }));

export const certSlides = (list) =>
  list.map((c) => ({
    key: c._id || c.title,
    node: (
      <div className="sitem">
        <button type="button" className="smedia cert" aria-label={"View " + c.title} onClick={() => openCert(c)}>
          <SmartImg src={c.image} alt={c.title} />
        </button>
        <div className="stext">
          <span className="kicker">Certificate</span>
          <h3>{c.title}</h3>
          <p>{c.desc || "Click the picture to view the certificate in full size."}</p>
          <div className="sbtns"><button type="button" className="btn" onClick={() => openCert(c)}>View Full Size</button></div>
        </div>
      </div>
    ),
  }));