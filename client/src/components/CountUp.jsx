import { useEffect, useRef, useState } from "react";

// "10+" jaisi value screen par aate hi 0 se ginti shuru
export default function CountUp({ value }) {
  const m = String(value).match(/^(\d+)(.*)$/);
  const end = m ? Number(m[1]) : 0;
  const suffix = m ? m[2] : String(value);
  const [n, setN] = useState(0);
  const ref = useRef(null);
  useEffect(() => {
    if (!m || typeof IntersectionObserver === "undefined") { setN(end); return; }
    let raf;
    const run = () => {
      const t0 = performance.now();
      const step = (t) => {
        const p = Math.min(1, (t - t0) / 1200);
        setN(Math.round(end * (1 - Math.pow(1 - p, 3))));
        if (p < 1) raf = requestAnimationFrame(step);
      };
      raf = requestAnimationFrame(step);
    };
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { run(); io.disconnect(); } }, { threshold: 0.4 });
    io.observe(ref.current);
    return () => { io.disconnect(); cancelAnimationFrame(raf); };
  }, [value]);
  return <span ref={ref}>{m ? n : ""}{suffix}</span>;
}
