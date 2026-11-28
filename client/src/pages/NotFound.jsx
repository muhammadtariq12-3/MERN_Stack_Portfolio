import { Link } from "react-router-dom";
import PageHead from "../components/PageHead.jsx";

export default function NotFound() {
  return (
    <>
      <PageHead title="404" sub="Yeh page nahi mila" />
      <section className="page"><Link className="btn" to="/">Home par jayein</Link></section>
    </>
  );
}
