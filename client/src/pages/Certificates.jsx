import PageHead from "../components/PageHead.jsx";
import Slider from "../components/Slider.jsx";
import { certSlides } from "../components/Cards.jsx";
import { useFetchState } from "../api";
import { site } from "../data/content";

export default function Certificates() {
  const [uploaded, loading] = useFetchState("/api/certificates", []); // /admin se upload kiye hue
  return (
    <>
      <PageHead title="Certificates" sub="Proof of my skills (click a picture to view it full size)" />
      <section className="section container">
        <Slider slides={certSlides([...site.certificates, ...uploaded])} />
        {loading && <div className="loadrow"><span className="spinner" /> Loading certificates…</div>}
      </section>
    </>
  );
}
