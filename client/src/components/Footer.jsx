import MailLink from "./MailLink.jsx";
import { useState } from "react";
import { Link } from "react-router-dom";
import SocialIcons from "./SocialIcons.jsx";
import { emailComposeUrl, site } from "../data/content";
import ClockLogo from "./ClockLogo.jsx";

const links = [["/", "Home"], ["/about", "About"], ["/projects", "Projects"], ["/certificates", "Certificates"], ["/resume", "Resume"], ["/contact", "Contact"]];
const developers = [
  ["/projects", "Documentation"],
  ["/projects/zarkhaiz-pakistan", "Authentication"],
  ["/projects/zarkhaiz-pakistan", "API Reference"],
  ["/contact", "Support"],
  ["/projects/zarkhaiz-pakistan", "Open Source"],
];
const resources = [
  ["/projects/zarkhaiz-pakistan", "Authentication"],
  ["/status", "System Status"],
  ["/terms", "Terms of Service"],
  ["/pricing", "Pricing"],
];

export default function Footer() {
  const [copied, setCopied] = useState(false);
  const copy = () => {
    if (navigator.clipboard) navigator.clipboard.writeText(site.email).then(() => { setCopied(true); setTimeout(() => setCopied(false), 1800); });
  };
  return (
    <footer className="footer">
      <div className="container">
        <div className="cta-band">
          <div>
            <h2>Let&apos;s build something great together</h2>
            <p>Open to internships, full-time roles and freelance projects.</p>
          </div>
          <div className="cta-btns">
            <Link className="btn" to="/contact">Start a conversation</Link>
            <a className="btn ghost" href={site.cv} download>Download CV</a>
          </div>
        </div>

        <div className="fcols">
          <div>
            <Link to="/" className="brand" aria-label={site.name + " home"}><ClockLogo /><b>{site.name}</b></Link>
            <p className="fblurb">{site.title} building fast, responsive and user-friendly web applications.</p>
            {site.available && <span className="badge"><i className="pulse" /> Available for work</span>}
          </div>
          <div>
            <h4>Explore</h4>
            <div className="flinks">{links.map(([to, l]) => <Link key={to} to={to}>{l}</Link>)}</div>
          </div>
          <div>
            <h4>Reach me (backup channels)</h4>
            <div className="flinks">
              <MailLink>{site.email}</MailLink>
              <button type="button" className="linkbtn" onClick={copy}>{copied ? "Email copied ✓" : "Copy email address"}</button>
              <a href={"https://wa.me/" + site.whatsappNumber} target="_blank" rel="noopener noreferrer">WhatsApp: {site.phone}</a>
              <a href={"tel:" + site.phone.replace(/\s/g, "")}>Call: {site.phone}</a>
              <a href={site.social.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
            </div>
          </div>
          <div>
            <h4>Follow</h4>
            <SocialIcons />
          </div>
          <div>
            <h4>Developers</h4>
            <div className="flinks">{developers.map(([to, label]) => <Link key={label} to={to}>{label}</Link>)}</div>
          </div>
          <div>
            <h4>Resources</h4>
            <div className="flinks">{resources.map(([to, label]) => <Link key={label} to={to}>{label}</Link>)}</div>
          </div>
        </div>

        <div className="fbottom">
          <span>&copy; {new Date().getFullYear()} {site.name}. All rights reserved.</span>
          <button type="button" className="linkbtn" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>Back to top ↑</button>
        </div>
      </div>
    </footer>
  );
}
