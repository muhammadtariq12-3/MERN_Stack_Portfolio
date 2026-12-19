import { Link } from "react-router-dom";
import Hero, { HeroPortrait } from "../components/Hero.jsx";
import TechMarquee from "../components/TechMarquee.jsx";
import Slider from "../components/Slider.jsx";
import Reveal from "../components/Reveal.jsx";
import SectionHead from "../components/SectionHead.jsx";
import SmartImg from "../components/SmartImg.jsx";
import { Stats, projectSlides, certSlides } from "../components/Cards.jsx";
import { useFetchState } from "../api";
import { site } from "../data/content";
import profileImg from "../images/tariq.jpeg";
import resumeThumb from "../images/resume-1.jpg";

export default function Home({ animateIntro = false }) {
  const [profile] = useFetchState("/api/profile", {});
  const [certs, certsLoading] = useFetchState("/api/certificates", []);
  return (
    <>
      <Hero animateIntro={animateIntro} />
      <HeroPortrait photo={profile.photo} />
      <section className="section container home-about">
        <Reveal><SectionHead eyebrow="About me" title="Building the web, end to end" to="/about" link="More about me" /></Reveal>
        <div className="bento">
          <Reveal className="card b-bio"><p className="lead">{site.bio}</p><Stats /></Reveal>
          <Reveal className="card b-skills" delay={120}>
            <h3>Core skills</h3>
            <div className="bars">{site.skills.map(([n, v]) => <div key={n}><span>{n}</span><em>{v}%</em><i style={{ "--w": v + "%" }} /></div>)}</div>
          </Reveal>
        </div>
      </section>
      <TechMarquee />

      <section className="section container">
        <Reveal><SectionHead eyebrow="What I do" title="Services" sub="From the database to the interface, I build complete web solutions." /></Reveal>
        <div className="services">
          {site.services.map(([t, d], i) => (
            <Reveal key={t} className="card service" delay={i * 80}><span className="snum">0{i + 1}</span><h3>{t}</h3><p>{d}</p></Reveal>
          ))}
        </div>
      </section>

      <section className="section container">
        <Reveal><SectionHead eyebrow="Selected work" title="Projects" sub="Design, code and a live demo for every project." to="/projects" link="All projects" /></Reveal>
        <Slider slides={projectSlides(site.projects)} />
      </section>

      <section className="section container">
        <Reveal><SectionHead eyebrow="Journey" title="Experience & education" /></Reveal>
        <div className="timeline">
          {site.timeline.map(([when, what], i) => (
            <Reveal key={when + what} className="tl-item" delay={i * 90}><span className="tl-dot" /><b>{when}</b><p>{what}</p></Reveal>
          ))}
        </div>
      </section>

      <section className="section container">
        <Reveal><SectionHead eyebrow="Credentials" title="Certificates" to="/certificates" link="All certificates" /></Reveal>
        <Slider slides={certSlides([...site.certificates, ...certs])} />
        {certsLoading && <div className="loadrow"><span className="spinner" /> Loading certificates…</div>}
      </section>

      <section className="section container">
        <Reveal className="card resume-cta">
          <div className="rc-thumb"><SmartImg src={resumeThumb} alt="Resume preview" /></div>
          <div>
            <span className="eyebrow">Resume</span>
            <h2>Want the full picture?</h2>
            <p>View my resume online or download the PDF to keep it.</p>
            <div className="sbtns">
              <Link className="btn" to="/resume">View resume</Link>
              <a className="btn ghost" href={site.cv} download>Download PDF</a>
            </div>
          </div>
        </Reveal>
      </section>
    </>
  );
}
