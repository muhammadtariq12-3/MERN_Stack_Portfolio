import { useEffect, useRef, useState } from "react";
import { adminReq } from "../api";
import PageHead from "../components/PageHead.jsx";
import { store } from "../lib/store";

const emptyDraft = { to: "", subject: "", message: "" };
const maxAttachments = 5;
const maxAttachmentSize = 5 * 1024 * 1024;
const attachmentTypes = ".jpg,.jpeg,.png,.gif,.webp,.pdf";
const invalidKeyMessage = "Invalid Admin Key. Please enter the correct key.";

export default function Compose() {
  const [access, setAccess] = useState("checking");
  const [adminKey, setAdminKey] = useState("");
  const [from, setFrom] = useState("");
  const [draft, setDraft] = useState(emptyDraft);
  const [attachments, setAttachments] = useState([]);
  const [status, setStatus] = useState(null);
  const [busy, setBusy] = useState(false);
  const fileInput = useRef(null);

  useEffect(() => {
    let active = true;
    if (!store.get("adminKey", "")) {
      setAccess("locked");
      return () => { active = false; };
    }

    adminReq("/api/admin/mailbox")
      .then(({ from: mailbox }) => {
        if (active) {
          setFrom(mailbox);
          setAccess("ready");
        }
      })
      .catch((error) => {
        if (!active) return;
        if (error.message === invalidKeyMessage) store.set("adminKey", "");
        setStatus({ type: "fail", text: error.message });
        setAccess("locked");
      });

    return () => { active = false; };
  }, []);

  const change = (event) => {
    setDraft({ ...draft, [event.target.name]: event.target.value });
  };

  const unlock = async (event) => {
    event.preventDefault();
    setBusy(true);
    setStatus(null);
    store.set("adminKey", adminKey);
    try {
      const mailbox = await adminReq("/api/admin/mailbox");
      setFrom(mailbox.from);
      setAccess("ready");
      setAdminKey("");
    } catch (error) {
      if (error.message === invalidKeyMessage) store.set("adminKey", "");
      setStatus({ type: "fail", text: error.message });
    } finally {
      setBusy(false);
    }
  };

  const addAttachments = (event) => {
    const selected = Array.from(event.target.files || []);
    event.target.value = "";
    if (attachments.length + selected.length > maxAttachments) {
      setStatus({ type: "fail", text: `You can attach up to ${maxAttachments} files.` });
      return;
    }
    const tooLarge = selected.find((file) => file.size > maxAttachmentSize);
    if (tooLarge) {
      setStatus({ type: "fail", text: `${tooLarge.name} is larger than 5 MB.` });
      return;
    }
    setAttachments((current) => [...current, ...selected]);
    setStatus(null);
  };

  const send = async (event) => {
    event.preventDefault();
    setBusy(true);
    setStatus(null);

    try {
      const body = new FormData();
      body.append("to", draft.to.trim());
      body.append("subject", draft.subject.trim());
      body.append("body", draft.message.trim());
      attachments.forEach((file) => body.append("attachments", file));

      await adminReq("/api/admin/compose", { method: "POST", body });
      setDraft(emptyDraft);
      setAttachments([]);
      setStatus({ type: "ok", text: "Email sent successfully." });
    } catch (error) {
      if (error.message === invalidKeyMessage) {
        store.set("adminKey", "");
        setAccess("locked");
      }
      setStatus({ type: "fail", text: error.message || "The email could not be sent." });
    } finally {
      setBusy(false);
    }
  };

  return (
    <>
      <PageHead title="Admin email composer" sub="Send an email to a client" />
      <main className="compose-page container">
        {access === "checking" && <p className="compose-access-status">Checking access…</p>}
        {access === "locked" && (
          <form className="card compose-unlock" onSubmit={unlock}>
            <h2>Unlock email composer</h2>
            <label>
              <span>Access key</span>
              <input
                type="password"
                autoComplete="current-password"
                value={adminKey}
                onChange={(event) => setAdminKey(event.target.value)}
                required
              />
            </label>
            <button className="btn" type="submit" disabled={busy}>{busy ? "Checking…" : "Continue"}</button>
            {status && <p className={"compose-status " + status.type} role="status" aria-live="polite">{status.text}</p>}
          </form>
        )}
        {access === "ready" && (
          <form className="card compose-card" onSubmit={send}>
            <header className="compose-header">
              <h2>New message</h2>
              <button className="btn compose-send" type="submit" disabled={busy}>
                <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m22 2-7 20-4-9-9-4Z" /><path d="M22 2 11 13" /></svg>
                {busy ? "Sending…" : "Send"}
              </button>
            </header>

            <label className="compose-field">
              <span>To</span>
              <input
                type="email"
                name="to"
                value={draft.to}
                onChange={change}
                placeholder="Client email address"
                autoComplete="email"
                required
              />
            </label>

            <div className="compose-field">
              <span>From</span>
              <span className="compose-from-address">{from}</span>
            </div>

            <label className="compose-field">
              <span>Subject</span>
              <input
                name="subject"
                value={draft.subject}
                onChange={change}
                placeholder="Subject"
                maxLength={200}
                required
              />
            </label>

            <textarea
              className="compose-body"
              name="message"
              value={draft.message}
              onChange={change}
              placeholder="Compose email"
              maxLength={10000}
              required
            />

            <div className="compose-tools">
              <input
                ref={fileInput}
                className="compose-file-input"
                type="file"
                accept={attachmentTypes}
                multiple
                onChange={addAttachments}
                aria-label="Choose image or PDF attachments"
              />
              <button
                className="compose-attach"
                type="button"
                onClick={() => fileInput.current?.click()}
                aria-label="Attach images or PDFs"
                title="Attach images or PDFs"
              >
                <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m21.4 11.1-8.5 8.5a6 6 0 0 1-8.5-8.5l9.2-9.2a4 4 0 0 1 5.7 5.7l-9.2 9.2a2 2 0 0 1-2.8-2.8l8.5-8.5" /></svg>
                <span>Attach files</span>
              </button>
              {attachments.length > 0 && (
                <ul className="compose-attachments" aria-label="Selected attachments">
                  {attachments.map((file, index) => (
                    <li key={`${file.name}-${file.lastModified}-${index}`}>
                      <span>{file.name} ({(file.size / 1024 / 1024).toFixed(1)} MB)</span>
                      <button
                        type="button"
                        onClick={() => setAttachments((current) => current.filter((_, i) => i !== index))}
                        aria-label={`Remove ${file.name}`}
                        title={`Remove ${file.name}`}
                      >×</button>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {status && <p className={"compose-status " + status.type} role="status" aria-live="polite">{status.text}</p>}
          </form>
        )}
      </main>
    </>
  );
}
