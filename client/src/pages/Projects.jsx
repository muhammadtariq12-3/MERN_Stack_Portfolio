import PageHead from "../components/PageHead.jsx";
import Slider from "../components/Slider.jsx";
import { projectSlides } from "../components/Cards.jsx";
import { site } from "../data/content";

export default function Projects() {
  return (
    <>
      <PageHead title="Projects" sub="Design, code and a live demo for every project" />
      <section className="section container">
        <Slider slides={projectSlides(site.projects)} />
      </section>
    </>
  );
}
