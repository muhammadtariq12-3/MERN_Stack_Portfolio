import { useEffect, useState } from "react";

const words = "Hello! I am Muhammad Tariq, Software Engineer, MERN Stack Developer, UI Designer".split(" ");

// Lines ek ek word karke aati hain, thori der ruk kar dobara shuru hoti hain
export default function Intro() {
  const [n, setN] = useState(0);
  useEffect(() => {
    const t = setTimeout(() => setN((x) => (x >= words.length ? 0 : x + 1)), n >= words.length ? 3000 : 380);
    return () => clearTimeout(t);
  }, [n]);
  return (
    <h1 className="intro" aria-label={words.join(" ")}>
      {words.map((w, i) => (
        <span key={i} aria-hidden="true" className={"w" + (i < n ? " on" : "") + (i === 3 || i === 4 ? " nm" : i > 4 ? " role" : "")}>{w}</span>
      ))}
    </h1>
  );
}
