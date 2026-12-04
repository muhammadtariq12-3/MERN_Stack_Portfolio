import { Suspense, lazy, useEffect, useRef, useState } from "react";
import { Route, Routes, useLocation } from "react-router-dom";
import Navbar from "./components/Navbar.jsx";
import Footer from "./components/Footer.jsx";
import DndToggle from "./components/DndToggle.jsx";
import ScrollManager from "./components/ScrollManager.jsx";
import Lightbox from "./components/Lightbox.jsx";
import PageLoader from "./components/PageLoader.jsx";
import BackToTop from "./components/BackToTop.jsx";

// Har page alag load hota hai; slow internet par loading circle dikhta hai
const Home = lazy(() => import("./pages/Home.jsx"));
const About = lazy(() => import("./pages/About.jsx"));
const Projects = lazy(() => import("./pages/Projects.jsx"));
const ProjectDetail = lazy(() => import("./pages/ProjectDetail.jsx"));
const Certificates = lazy(() => import("./pages/Certificates.jsx"));
const Resume = lazy(() => import("./pages/Resume.jsx"));
const Contact = lazy(() => import("./pages/Contact.jsx"));
const Compose = lazy(() => import("./pages/Compose.jsx"));
const AdminCompose = lazy(() => import("./pages/AdminCompose.jsx"));
const Admin = lazy(() => import("./pages/Admin.jsx"));
const FooterPage = lazy(() => import("./pages/FooterPage.jsx"));
const NotFound = lazy(() => import("./pages/NotFound.jsx"));

// Page badalte waqt thora sa loading circle, phir page khulta hai
function RouteLoader() {
  const loc = useLocation();
  const first = useRef(true);
  const [on, setOn] = useState(false);
  useEffect(() => {
    if (first.current) { first.current = false; return; }
    setOn(true);
    const t = setTimeout(() => setOn(false), 450);
    return () => clearTimeout(t);
  }, [loc.key]);
  return on ? <div className="routeload"><span className="spinner big" aria-label="Loading" /></div> : null;
}

export default function App() {
  return (
    <>
      <ScrollManager />
      <Navbar />
      <RouteLoader />
      <Suspense fallback={<PageLoader />}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/projects/:slug" element={<ProjectDetail />} />
          <Route path="/certificates" element={<Certificates />} />
          <Route path="/resume" element={<Resume />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/compose" element={<Compose />} />
          <Route path="/admin/compose" element={<AdminCompose />} />
          <Route path="/admin" element={<Admin />} />
          <Route path="/status" element={<FooterPage page="status" />} />
          <Route path="/terms" element={<FooterPage page="terms" />} />
          <Route path="/pricing" element={<FooterPage page="pricing" />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Suspense>
      <Footer />
      <DndToggle />
      <Lightbox />
      <BackToTop />
    </>
  );
}
