import { site } from "../data/content";

export default function TechMarquee() {
  return (
    <div className="tmarquee" aria-label="Technologies I work with">
      <div className="ttrack">
        {[...site.tech, ...site.tech].map((t, i) => <span key={i} className="tchip">{t}</span>)}
      </div>
    </div>
  );
}
