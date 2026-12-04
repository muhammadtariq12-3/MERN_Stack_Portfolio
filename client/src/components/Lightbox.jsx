import { useEffect, useState } from "react";

// Certificate par click karne se bari picture khulti hai
export default function Lightbox() {
  const [c, setC] = useState(null);
  useEffect(() => {
    const open = (e) => setC(e.detail);
    const key = (e) => e.key === "Escape" && setC(null);
    addEventListener("lightbox", open);
    addEventListener("keydown", key);
    return () => { removeEventListener("lightbox", open); removeEventListener("keydown", key); };
  }, []);
  if (!c) return null;
  return (
    <div className="lb" onClick={() => setC(null)}>
      {c.iframe
        ? <iframe className="lb-frame" src={c.iframe} title={c.title + " full project"} />
        : <img src={c.image} alt={c.title} />}
      <button className="lbx" aria-label="Band karein">✕</button>
    </div>
  );
}
