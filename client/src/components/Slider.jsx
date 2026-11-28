import { useEffect, useRef, useState } from "react";

// Screen par ek item; thori der baad agla slide hota hai (hover par ruk jata hai)
export default function Slider({ slides, interval = 5000 }) {
  const n = slides.length;
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const x0 = useRef(0);
  const go = (d) => setI((v) => (v + d + n) % n);
  useEffect(() => {
    if (paused || n < 2) return;
    const t = setInterval(() => setI((v) => (v + 1) % n), interval);
    return () => clearInterval(t);
  }, [paused, n, interval]);
  const cur = Math.min(i, n - 1);
  return (
    <div
      className="slider"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onTouchStart={(e) => { x0.current = e.touches[0].clientX; }}
      onTouchEnd={(e) => { const d = e.changedTouches[0].clientX - x0.current; if (Math.abs(d) > 50) go(d < 0 ? 1 : -1); }}
    >
      <div className="strack" style={{ transform: `translateX(-${cur * 100}%)` }}>
        {slides.map((s) => <div className="slide" key={s.key}>{s.node}</div>)}
      </div>
      {n > 1 && (
        <>
          <button className="sarrow prev" aria-label="Previous" onClick={() => go(-1)}>‹</button>
          <button className="sarrow next" aria-label="Next" onClick={() => go(1)}>›</button>
          <div className="sdots">
            {slides.map((s, k) => <button key={s.key} aria-label={"Slide " + (k + 1)} className={k === cur ? "on" : ""} onClick={() => setI(k)} />)}
          </div>
        </>
      )}
    </div>
  );
}
