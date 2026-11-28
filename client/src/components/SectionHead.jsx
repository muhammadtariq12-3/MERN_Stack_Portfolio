import { Link } from "react-router-dom";

export default function SectionHead({ eyebrow, title, sub, to, link }) {
  return (
    <div className="shead">
      <div>
        <span className="eyebrow">{eyebrow}</span>
        <h2>{title}</h2>
        {sub && <p>{sub}</p>}
      </div>
      {to && <Link className="more" to={to}>{link} →</Link>}
    </div>
  );
}
