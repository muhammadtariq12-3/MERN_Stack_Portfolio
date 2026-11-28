import PageHead from "../components/PageHead.jsx";
import Reveal from "../components/Reveal.jsx";
import SectionHead from "../components/SectionHead.jsx";
import { Stats } from "../components/Cards.jsx";
import { site } from "../data/content";

export default function About() {
  return (
    <>
      <PageHead title="About Me" sub="Who I am, what I do and where I have worked" />
      <section className="section container">
        <div className="bento">
          <Reveal className="card b-bio"><p className="lead">{site.bio}</p><Stats />
            <div className="sbtns"><a className="btn" href={site.cv} download>Download CV</a></div>
          </Reveal>
          <Reveal className="card b-skills" delay={120}>
            <h3>Core skills</h3>
            <div className="bars">{site.skills.map(([n, v]) => <div key={n}><span>{n}</span><em>{v}%</em><i style={{ "--w": v + "%" }} /></div>)}</div>
          </Reveal>
        </div>
      </section>
      <section className="section container">
        <Reveal><SectionHead eyebrow="What I do" title="Services" /></Reveal>
        <div className="services">
          {site.services.map(([t, d], i) => <Reveal key={t} className="card service" delay={i * 80}><span className="snum">0{i + 1}</span><h3>{t}</h3><p>{d}</p></Reveal>)}
        </div>
      </section>
      <section className="section container">
        <Reveal><SectionHead eyebrow="Journey" title="Experience & education" /></Reveal>
        <div className="timeline">
          {site.timeline.map(([when, what], i) => <Reveal key={when + what} className="tl-item" delay={i * 90}><span className="tl-dot" /><b>{when}</b><p>{what}</p></Reveal>)}
        </div>
      </section>
      <section className="section container">
        <Reveal><SectionHead eyebrow="Toolbox" title="Technologies" /></Reveal>
        <div className="chips">{site.tech.map((t) => <span key={t}>{t}</span>)}</div>
      </section>
    </>
  );
}
