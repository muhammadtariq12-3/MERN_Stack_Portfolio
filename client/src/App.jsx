import { Suspense, lazy, useState } from "react";
import { Route, Routes } from "react-router-dom";
import Navbar from "./components/Navbar.jsx";
import Footer from "./components/Footer.jsx";
import DndToggle from "./components/DndToggle.jsx";
import ScrollManager from "./components/ScrollManager.jsx";
import Lightbox from "./components/Lightbox.jsx";
import PageLoader from "./components/PageLoader.jsx";
import WelcomeLoader from "./components/WelcomeLoader.jsx";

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

export default function App() {
  const [showWelcome, setShowWelcome] = useState(() => window.location.pathname === "/");

  return (
    <>
      {showWelcome && <WelcomeLoader onComplete={() => setShowWelcome(false)} />}
      <ScrollManager />
      <Navbar />
      <Suspense fallback={<PageLoader />}>
        <Routes>
          <Route path="/" element={<Home animateIntro={!showWelcome} />} />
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
    </>
  );
}
