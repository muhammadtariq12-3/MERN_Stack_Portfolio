import { Link } from "react-router-dom";
import PageHead from "../components/PageHead.jsx";

const pages = {
  status: {
    title: "System Status",
    sub: "Current availability and operational information",
    intro: "This portfolio and its connected demos are designed to remain fast and accessible.",
    items: [
      ["Portfolio", "Operational", "The portfolio website and project pages are available."],
      ["Contact service", "Operational", "Email and contact-form delivery can be reached through the contact page."],
      ["Project demos", "Operational", "Static and deployed project demonstrations are available when listed by the project."],
    ],
  },
  terms: {
    title: "Terms of Service",
    sub: "Terms for using this portfolio and its project demonstrations",
    intro: "By using this website, you agree to use all content and demonstrations responsibly.",
    items: [
      ["Website use", "Use the portfolio for lawful, personal and professional purposes only."],
      ["Project content", "Projects and source downloads are provided for review and educational reference."],
      ["Availability", "Features and demos may change as projects are updated or maintained."],
    ],
  },
  pricing: {
    title: "Project Pricing",
    sub: "Flexible engagement options for modern web projects",
    intro: "Pricing is estimated after project scope, features and timelines are confirmed.",
    items: [
      ["Landing Page", "Starting from $150", "Responsive, polished business or personal websites."],
      ["Full MERN Application", "Custom quote", "Authentication, dashboards, APIs and database features."],
      ["Maintenance", "Custom quote", "Updates, improvements, fixes and ongoing technical support."],
    ],
  },
};

export default function FooterPage({ page }) {
  const content = pages[page];

  return (
    <>
      <PageHead title={content.title} sub={content.sub} />
      <section className="page">
        <div className="card footer-page-intro">
          <p>{content.intro}</p>
        </div>
        <div className="footer-page-grid">
          {content.items.map(([title, status, detail]) => (
            <article className="card footer-page-card" key={title}>
              <div className="footer-page-heading">
                <h2>{title}</h2>
                {page === "status" && <span className="status-dot"><i /> {status}</span>}
                {page !== "status" && <strong>{status}</strong>}
              </div>
              <p>{detail}</p>
            </article>
          ))}
        </div>
        <div className="footer-page-action">
          <Link className="btn" to="/contact">Discuss a project</Link>
          {page === "terms" && <Link className="btn ghost" to="/projects">View projects</Link>}
        </div>
      </section>
    </>
  );
}
