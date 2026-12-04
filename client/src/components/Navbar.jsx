import { useEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { site } from "../data/content";
import { useMode } from "../lib/theme";
import ClockLogo from "./ClockLogo.jsx";
import ProjectBrand from "./ProjectBrand.jsx";

const I = {
  home: <><path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" /><polyline points="9 22 9 12 15 12 15 22" /></>,
  user: <><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" /><circle cx="12" cy="7" r="4" /></>,
  work: <><rect width="20" height="14" x="2" y="7" rx="2" /><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" /></>,
  award: <><circle cx="12" cy="8" r="6" /><path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11" /></>,
  file: <><path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z" /><polyline points="14 2 14 8 20 8" /></>,
  mail: <><rect x="2" y="4" width="20" height="16" rx="2" /><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" /></>,
};
const links = [
  ["/", "Home", "home", "Intro and highlights"],
  ["/about", "About", "user", "Skills, services and journey"],
  ["/projects", "Projects", "work", "Case studies with live demos"],
  ["/certificates", "Certificates", "award", "Degree, training and internships"],
  ["/resume", "Resume", "file", "View my CV online"],
  ["/contact", "Contact", "mail", "Let's work together"],
];
const modes = [["dark", "Dark"], ["light", "Light"], ["bw", "Black & White"]];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [pct, setPct] = useState(0);
  const [mode, setMode] = useMode();
  const ref = useRef(null);
  const btn = useRef(null);
  const loc = useLocation();
  const featured = site.projects[0];

  useEffect(() => setOpen(false), [loc]);
  useEffect(() => {
    const out = (e) => { if (ref.current && !ref.current.contains(e.target)) setOpen(false); };
    const esc = (e) => { if (e.key === "Escape") { setOpen(false); } };
    const scroll = () => {
      const d = document.documentElement;
      const max = d.scrollHeight - d.clientHeight;
      setPct(max > 0 ? (window.scrollY / max) * 100 : 0);
    };
    document.addEventListener("click", out);
    addEventListener("keydown", esc);
    addEventListener("scroll", scroll, { passive: true });
    return () => { document.removeEventListener("click", out); removeEventListener("keydown", esc); removeEventListener("scroll", scroll); };
  }, []);
  useEffect(() => {
    if (open && ref.current) { const first = ref.current.querySelector(".mm a"); if (first) first.focus(); }
  }, [open]);

  // Arrow keys se menu items ke beech move
  const onKey = (e) => {
    if (e.key !== "ArrowDown" && e.key !== "ArrowUp") return;
    const els = [...ref.current.querySelectorAll(".mm a, .mm button")];
    const i = els.indexOf(document.activeElement);
    e.preventDefault();
    els[(i + (e.key === "ArrowDown" ? 1 : -1) + els.length) % els.length].focus();
  };

  return (
    <div className="nav-wrap">
      <div className="progress" style={{ width: pct + "%" }} />
      {open && <button type="button" className="menu-backdrop" aria-label="Close menu" onClick={() => setOpen(false)} />}
      <nav className={"nav container" + (open ? " menu-open" : "")} ref={ref} aria-label="Main" onKeyDown={onKey}>
        <Link to="/" className="brand" aria-label={site.name + " home"}><ClockLogo /><b>{site.name}</b></Link>
        <div className="nav-right">
          <Link className="btn sm hide-sm" to="/contact">Hire me</Link>
          <button ref={btn} type="button" className={"menu-btn" + (open ? " open" : "")} aria-label="Menu" aria-expanded={open} onClick={() => setOpen(!open)}>
            <span /><span /><span />
          </button>
        </div>

        <div className={"mm" + (open ? " open" : "")} aria-hidden={!open}>
          <div className="mm-links">
            {links.map(([to, label, icon, desc], i) => (
              <NavLink key={to} to={to} end={to === "/"} tabIndex={open ? 0 : -1} className={({ isActive }) => "mm-item" + (isActive ? " active" : "")}>
                <span className="mm-ic"><svg viewBox="0 0 24 24" aria-hidden="true">{I[icon]}</svg></span>
                <span className="mm-t"><b>{label}</b><small>{desc}</small></span>
                <em>0{i + 1}</em>
              </NavLink>
            ))}
          </div>
          <aside className="mm-side">
            <Link to={"/projects/" + featured.slug} className="mm-feature" tabIndex={open ? 0 : -1}>
              <img src={featured.preview} alt="" loading="lazy" />
              <ProjectBrand />
              <div><small>Featured project</small><b>{featured.title}</b><span>{featured.kind || "Case study"} →</span></div>
            </Link>
            <div className="mm-actions">
              <Link className="btn sm" to="/contact" tabIndex={open ? 0 : -1}>Hire me</Link>
              <a className="btn sm ghost" href={site.cv} download tabIndex={open ? 0 : -1}>Download CV</a>
              <button type="button" className="btn sm ghost" tabIndex={open ? 0 : -1} onClick={() => { setOpen(false); window.scrollTo({ top: 0, behavior: "smooth" }); }}>Back to top ↑</button>
            </div>
            <div className="mm-foot">
              <div className="seg3" role="group" aria-label="Theme">
                {modes.map(([m, l]) => <button type="button" key={m} tabIndex={open ? 0 : -1} className={mode === m ? "on" : ""} aria-pressed={mode === m} onClick={() => setMode(m)}>{l}</button>)}
              </div>
              <div className="mm-meta"><span>{site.available && <i className="pulse" />} {site.available ? "Available for work" : "Currently busy"}</span><span>{site.location}</span></div>
            </div>
          </aside>
        </div>
      </nav>
    </div>
  );
}
