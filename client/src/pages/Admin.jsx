import { useEffect, useState } from "react";
import PageHead from "../components/PageHead.jsx";
import { api, adminReq } from "../api";
import { store } from "../lib/store";

export default function Admin() {
  const [key, setKey] = useState(store.get("adminKey", ""));
  const [ok, setOk] = useState(false);
  const [msg, setMsg] = useState("");
  const [certs, setCerts] = useState([]);
  const [mails, setMails] = useState([]);

  const load = () => {
    api("/api/certificates").then(setCerts);
    adminReq("/api/admin/messages").then(setMails).catch(() => {});
  };
  const login = async () => {
    store.set("adminKey", key);
    try { await adminReq("/api/admin/check"); setOk(true); setMsg(""); load(); }
    catch (e) { setOk(false); setMsg(e.message); }
  };
  useEffect(() => { if (key) login(); }, []);

  const up = async (url, files, field = "file") => {
    if (!files.length) return;
    const fd = new FormData();
    [...files].forEach((f) => fd.append(field, f));
    try { await adminReq(url, { method: "POST", body: fd }); setMsg("Upload ho gaya ✅"); load(); }
    catch (e) { setMsg(e.message); }
  };
  const testMail = async () => {
    setMsg("Sending test email...");
    try { const r = await adminReq("/api/admin/test-email"); setMsg(r.message); }
    catch (e) { setMsg(e.message); }
  };
  const testSms = async () => {
    setMsg("Sending test SMS...");
    try { const r = await adminReq("/api/admin/test-sms"); setMsg(r.message); }
    catch (e) { setMsg(e.message); }
  };
  const del = (id) => adminReq("/api/admin/certificates/" + id, { method: "DELETE" }).then(load);

  return (
    <>
      <PageHead title="Admin" sub="Photo, resume aur certificates yahan se upload karein" />
      <section className="page">
        {!ok ? (
          <div className="form">
            <input type="password" placeholder="Admin key" value={key} onChange={(e) => setKey(e.target.value)} />
            <button className="btn" onClick={login}>Login</button>
            <p>{msg}</p>
          </div>
        ) : (
          <>
            <p className="hint">{msg}</p>
            <div className="rbtns">
              <label className="btn">Photo<input type="file" accept="image/*" hidden onChange={(e) => up("/api/admin/photo", e.target.files)} /></label>
              <label className="btn">Resume (picture)<input type="file" accept="image/*" hidden onChange={(e) => up("/api/admin/resume", e.target.files)} /></label>
              <label className="btn">+ Certificates<input type="file" accept="image/*" multiple hidden onChange={(e) => up("/api/admin/certificates", e.target.files, "files")} /></label>
            </div>
            <div className="rbtns" style={{ marginTop: 16 }}>
              <button className="btn ghost" onClick={testMail}>Send test email</button>
              <button className="btn ghost" onClick={testSms}>Send test SMS</button>
            </div>
            <h2>Certificates</h2>
            <div className="rbtns">
              {certs.map((c) => (
                <div className="cadm" key={c._id}>
                  <div className="ccard"><img src={c.image} alt={c.title} /></div>
                  <button className="btn ghost" onClick={() => del(c._id)}>Delete</button>
                </div>
              ))}
            </div>
            <h2>Messages</h2>
            {mails.length ? mails.map((m) => <div className="msg" key={m._id}><b>{m.name}</b> ({m.email})<p>{m.message}</p></div>) : <p className="hint">Abhi koi message nahi aaya.</p>}
          </>
        )}
      </section>
    </>
  );
}
