import MailLink from "../components/MailLink.jsx";
import { gmailUrl, outlookUrl, mailtoUrl } from "../lib/mail";

import { useState, useEffect } from "react";
import { useLocation } from "react-router-dom";
import PageHead from "../components/PageHead.jsx";
import SocialIcons from "../components/SocialIcons.jsx";
import { api } from "../api";
import { site } from "../data/content";

export default function Contact() {
  const location = useLocation();
  const [f, setF] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [msg, setMsg] = useState(null);
  const [busy, setBusy] = useState(false);
  const [copied, setCopied] = useState(false);

  // Automatically remove alerts after 3 seconds
  useEffect(() => {
    if (!msg) return;

    const timer = setTimeout(() => {
      setMsg(null);
    }, 3000);

    return () => clearTimeout(timer);
  }, [msg]);

  useEffect(() => {
    if (location.hash !== "#contact-form") return;
    const timer = setTimeout(() => {
      document.getElementById("contact-form")?.scrollIntoView({ behavior: "smooth", block: "center" });
    }, 100);
    return () => clearTimeout(timer);
  }, [location.key, location.hash]);

  const change = (e) => {
    setF({ ...f, [e.target.name]: e.target.value });
  };

  const submit = async (e) => {
    e.preventDefault();

    if (!f.name.trim() || !f.email.trim() || !f.message.trim()) {
      setMsg({
        type: "error",
        text: "Please fill in all fields.",
      });
      return;
    }

    if (!/\S+@\S+\.\S+/.test(f.email)) {
      setMsg({
        type: "error",
        text: "Please enter a valid email address.",
      });
      return;
    }

    setBusy(true);
    setMsg(null);

    try {
      const result = await api("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: f.name.trim(),
          email: f.email.trim(),
          message: f.message.trim(),
        }),
      });

      if (!result.ok || result.saved === false) {
        throw new Error(
          result.error || "Your message could not be saved."
        );
      }

      if (result.delivery && result.delivery.email === false) {
        setMsg({
          type: "fail",
          text: result.warning || "Your message was saved, but the email notification could not be sent. Please use WhatsApp or email below.",
        });
      } else {
        setF({
          name: "",
          email: "",
          message: "",
        });
        setMsg({
          type: "ok",
          text: "Thank you! Your message has been sent successfully.",
        });
      }
    } catch (err) {
      setMsg({
        type: "fail",
        text: err.message || "The message could not be sent right now.",
      });
    } finally {
      setBusy(false);
    }
  };

  const body = `Hi ${site.name.split(" ")[0]}, I am ${f.name || "(your name)"}.

${f.message}

My email: ${f.email}`;

  const wa = `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(body)}`;

  const copyMail = () => {
    if (!navigator.clipboard) return;

    navigator.clipboard.writeText(site.email).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    });
  };

  return (
    <>
      <PageHead
        title="Contact"
        sub="Have a project or an opportunity? Let's talk"
      />

      <section className="section container">
        <div className="contact-grid">
          <div className="cinfo">
            <div className="card citem">
              <span>Email</span>
              <MailLink>{site.email}</MailLink>
              <button
                type="button"
                className="linkbtn"
                onClick={copyMail}
              >
                {copied ? "Copied ✓" : "Copy"}
              </button>
              <div className="mailbox">
                <a className="btn sm ghost" href={gmailUrl()} target="_blank" rel="noopener noreferrer">Gmail</a>
                <a className="btn sm ghost" href={outlookUrl()} target="_blank" rel="noopener noreferrer">Outlook</a>
                <a className="btn sm ghost" href={mailtoUrl()}>Mail app</a>
              </div>
            </div>

            <div className="card citem">
              <span>WhatsApp / Phone</span>
              <a
                href={"https://wa.me/" + site.whatsappNumber}
                target="_blank"
                rel="noopener noreferrer"
              >
                {site.phone}
              </a>
            </div>

            <div className="card citem">
              <span>Location</span>
              <b>{site.location}</b>
            </div>

            <div className="card citem">
              <span>Social</span>
              <SocialIcons />
            </div>
          </div>

          <form
            id="contact-form"
            className="card cform"
            onSubmit={submit}
            noValidate
          >
            <h3>Send a message</h3>

            <input
              name="name"
              placeholder="Your name"
              value={f.name}
              onChange={change}
              autoComplete="name"
            />

            <input
              name="email"
              type="email"
              placeholder="Your email"
              value={f.email}
              onChange={change}
              autoComplete="email"
            />

            <textarea
              name="message"
              rows="6"
              placeholder="How can I help you?"
              value={f.message}
              onChange={change}
            />

            <button
              className="btn"
              type="submit"
              disabled={busy}
            >
              {busy ? "Sending..." : "Send message"}
            </button>

            {msg && (
              <p
                className={"fmsg " + msg.type}
                role="status"
                aria-live="polite"
              >
                {msg.text}
              </p>
            )}

            {msg && msg.type === "fail" && (
              <p className="fmsg backup">
                You can also send your message by{" "}
                <MailLink body={body}>email</MailLink> or{" "}
                <a
                  href={wa}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  WhatsApp
                </a>.
              </p>
            )}
          </form>
        </div>
      </section>
    </>
  );
}
