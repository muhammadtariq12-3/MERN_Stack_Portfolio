import { useEffect, useRef, useState } from "react";
import { api } from "../api";
import { site } from "../data/content";

const emptyDraft = { from: "", subject: "", message: "" };
const maxAttachments = 5;
const maxAttachmentSize = 5 * 1024 * 1024;
const attachmentTypes = ".jpg,.jpeg,.png,.gif,.webp,.pdf";

export default function Compose() {
  const [to, setTo] = useState("");
  const [draft, setDraft] = useState(emptyDraft);
  const [attachments, setAttachments] = useState([]);
  const [status, setStatus] = useState(null);
  const [mailboxLoading, setMailboxLoading] = useState(true);
  const [busy, setBusy] = useState(false);
  const fileInput = useRef(null);

  useEffect(() => {
    let active = true;
    api("/api/contact/mailbox")
      .then(({ to: recipient }) => {
        if (active) setTo(recipient || site.email);
      })
      .catch((error) => {
        if (active) {
          setTo(site.email);
          setStatus({ type: "fail", text: error.message || "Using the portfolio email address." });
        }
      })
      .finally(() => {
        if (active) setMailboxLoading(false);
      });

    return () => { active = false; };
  }, []);

  const change = (event) => {
    setDraft({ ...draft, [event.target.name]: event.target.value });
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
      body.append("email", draft.from.trim());
      body.append("subject", draft.subject.trim());
      body.append("message", draft.message.trim());
      attachments.forEach((file) => body.append("attachments", file));

      const result = await api("/api/contact", { method: "POST", body });
      if (!result.ok || result.saved === false) {
        throw new Error(result.error || "Your message could not be sent.");
      }
      if (result.delivery && result.delivery.email === false) {
        setStatus({ type: "fail", text: result.warning || "Your message was saved, but the email could not be sent." });
        return;
      }

      setDraft(emptyDraft);
      setAttachments([]);
      setStatus({ type: "ok", text: "Email sent successfully." });
    } catch (error) {
      setStatus({ type: "fail", text: error.message || "The email could not be sent." });
    } finally {
      setBusy(false);
    }
  };

  return (
    <main className="compose-page container">
      <form className="card compose-card" onSubmit={send}>
          <header className="compose-header">
            <h2>New message</h2>
            <button className="btn compose-send" type="submit" disabled={busy || mailboxLoading || !to}>
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m22 2-7 20-4-9-9-4Z" /><path d="M22 2 11 13" /></svg>
              {busy ? "Sending…" : "Send"}
            </button>
          </header>

          <div className="compose-field">
            <span>To</span>
            <span className="compose-from-address">{mailboxLoading ? "Loading…" : to || "Recipient unavailable"}</span>
          </div>

          <label className="compose-field">
            <span>From</span>
            <input
              type="email"
              name="from"
              value={draft.from}
              onChange={change}
              placeholder="Your email address"
              autoComplete="email"
              required
            />
          </label>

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
            maxLength={4000}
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
    </main>
  );
}
