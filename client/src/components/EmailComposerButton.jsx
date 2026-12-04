import { useEffect, useState } from "react";
import { adminReq } from "../api";
import { store } from "../lib/store";

const emptyMessage = { to: "", subject: "", body: "" };

export default function EmailComposerButton({ children }) {
  const [open, setOpen] = useState(false);
  const [access, setAccess] = useState("locked");
  const [adminKey, setAdminKey] = useState("");
  const [from, setFrom] = useState("");
  const [message, setMessage] = useState(emptyMessage);
  const [notice, setNotice] = useState("");
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    if (!open) return undefined;
    const closeOnEscape = (event) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [open]);

  const openComposer = async () => {
    setOpen(true);
    setNotice("");
    if (!store.get("adminKey", "")) {
      setAccess("locked");
      return;
    }

    setAccess("checking");
    try {
      const mailbox = await adminReq("/api/admin/mailbox");
      setFrom(mailbox.from);
      setAccess("ready");
    } catch (error) {
      setAccess("locked");
      setNotice(error.message);
    }
  };

  const unlock = async (event) => {
    event.preventDefault();
    setBusy(true);
    store.set("adminKey", adminKey);
    try {
      const mailbox = await adminReq("/api/admin/mailbox");
      setFrom(mailbox.from);
      setAccess("ready");
      setNotice("");
    } catch (error) {
      setNotice(error.message);
    } finally {
      setBusy(false);
    }
  };

  const changeMessage = (event) => {
    setMessage({ ...message, [event.target.name]: event.target.value });
  };

  const send = async (event) => {
    event.preventDefault();
    setBusy(true);
    setNotice("");
    try {
      await adminReq("/api/admin/compose", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(message),
      });
      setMessage(emptyMessage);
      setNotice("Email sent successfully.");
    } catch (error) {
      setNotice(error.message);
    } finally {
      setBusy(false);
    }
  };

  return (
    <>
      <button
        className="email-compose-trigger"
        type="button"
        aria-label="Open email composer"
        title="Compose an email"
        onClick={openComposer}
      >
        {children}
      </button>
      {open && (
        <div
          className="email-compose-backdrop"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) setOpen(false);
          }}
        >
          <section className="card email-compose-dialog" role="dialog" aria-modal="true" aria-labelledby="email-compose-title">
            <header className="email-compose-header">
              <button className="email-compose-icon" type="button" aria-label="Close composer" title="Close" onClick={() => setOpen(false)}>
                <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m6 6 12 12M18 6 6 18" /></svg>
              </button>
              <h2 id="email-compose-title">{access === "ready" ? "Compose email" : "New message"}</h2>
              {access === "ready" && (
                <button className="email-compose-icon send-icon" type="submit" form="email-compose-form" aria-label="Send email" title="Send" disabled={busy}>
                  <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m22 2-7 20-4-9-9-4Z" /><path d="M22 2 11 13" /></svg>
                </button>
              )}
            </header>

            {access === "checking" && <p className="email-compose-notice">Checking admin access…</p>}
            {access === "locked" && (
              <form className="cform email-compose-form" onSubmit={unlock}>
                <label className="email-compose-key">
                  <span>Admin key</span>
                  <input
                    type="password"
                    autoComplete="current-password"
                    value={adminKey}
                    onChange={(event) => setAdminKey(event.target.value)}
                    required
                  />
                </label>
                <button className="btn" type="submit" disabled={busy}>Unlock composer</button>
              </form>
            )}
            {access === "ready" && (
              <form id="email-compose-form" className="email-compose-form" onSubmit={send}>
                <label className="email-compose-field">
                  <span>To</span>
                  <input
                    type="email"
                    name="to"
                    value={message.to}
                    onChange={changeMessage}
                    autoComplete="email"
                    required
                  />
                </label>
                <div className="email-compose-field email-compose-from">
                  <span>From</span>
                  <span className="email-compose-address">{from}</span>
                </div>
                <label className="email-compose-field">
                  <span>Subject</span>
                  <input
                    name="subject"
                    value={message.subject}
                    onChange={changeMessage}
                    required
                  />
                </label>
                <textarea
                  className="email-compose-body"
                  name="body"
                  placeholder="Compose email"
                  value={message.body}
                  onChange={changeMessage}
                  required
                />
                <button className="btn email-compose-send" type="submit" disabled={busy}>
                  {busy ? "Sending…" : "Send"}
                </button>
              </form>
            )}

            {notice && <p className="email-compose-notice" role="status" aria-live="polite">{notice}</p>}
          </section>
        </div>
      )}
    </>
  );
}
