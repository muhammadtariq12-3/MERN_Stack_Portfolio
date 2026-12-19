import { useEffect, useState } from "react";

const words = "Hello! I am Muhammad Tariq, Software Engineer, MERN Stack Developer, UI Designer".split(" ");
const WORD_INTERVAL = 0.65;
const WORD_DURATION = 0.55;
const CYCLE_DURATION = (words.length - 1) * WORD_INTERVAL + WORD_DURATION + 0.8;

export default function Intro({ animate = false }) {
  const [cycle, setCycle] = useState(0);

  useEffect(() => {
    if (!animate) return undefined;
    const timer = window.setTimeout(() => setCycle((value) => value + 1), CYCLE_DURATION * 1000);
    return () => window.clearTimeout(timer);
  }, [animate, cycle]);

  return (
    <h1 key={cycle} className={"intro" + (animate ? " animate" : "")} aria-label={words.join(" ")}>
      {words.map((w, i) => (
        <span
          key={i}
          aria-hidden="true"
          className={"w" + (i === 3 || i === 4 ? " nm" : i > 4 ? " role" : "")}
          style={{ animationDelay: `${i * WORD_INTERVAL}s` }}
        >
          {w}
        </span>
      ))}
    </h1>
  );
}
