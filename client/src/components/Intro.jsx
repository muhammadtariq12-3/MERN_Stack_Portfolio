const words = "Hello! I am Muhammad Tariq, Software Engineer, MERN Stack Developer, UI Designer".split(" ");
const WORD_INTERVAL = 0.12;

export default function Intro({ animate = false }) {
  return (
    <h1 className={"intro" + (animate ? " animate" : "")} aria-label={words.join(" ")}>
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
