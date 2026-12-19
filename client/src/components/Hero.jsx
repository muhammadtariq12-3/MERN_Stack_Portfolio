import { Link } from "react-router-dom";
import SmartImg from "./SmartImg.jsx";
import Intro from "./Intro.jsx";
import SocialIcons from "./SocialIcons.jsx";
import { site } from "../data/content";
import profileImg from "../images/tariq.jpeg";

export default function Hero({ animateIntro = false }) {
  return (
    <section className="hero container">
      <div className="hero-text">
        {site.available && <span className="badge"><i className="pulse" /> Available for work</span>}
        <Intro animate={animateIntro} />
        <p className="bio">
          I am a Full Stack Developer with hands-on experience building scalable, responsive, and high-performance web
          applications using the MERN stack. Proficient in React.js, Node.js, Express.js, MongoDB, JavaScript, REST APIs,
          and modern UI development, with a strong focus on clean code, performance, and user experience.
        </p>
        <div className="hbtns">
          <Link className="btn" to="/projects">View my work</Link>
          <a className="btn ghost" href={site.cv} download>Download CV</a>
          <Link className="btn text" to="/contact">Contact me →</Link>
        </div>
        <SocialIcons className="social hsocial" />
      </div>
    </section>
  );
}

export function HeroPortrait({ photo }) {
  const src = photo && photo.trim() ? photo : profileImg;
  return (
    <section className="home-portrait container" aria-label="Profile photo">
      <div className="home-portrait-frame">
        <SmartImg key={src} src={src} fallback={profileImg} alt={site.name} />
      </div>
    </section>
  );
}
