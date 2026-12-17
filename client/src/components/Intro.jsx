const words = "Hello! I am Muhammad Tariq, Software Engineer, MERN Stack Developer, UI Designer".split(" ");

export default function Intro() {
  return (
    <h1 className="intro" aria-label={words.join(" ")}>
      {words.map((w, i) => (
        <span key={i} aria-hidden="true" className={"w on" + (i === 3 || i === 4 ? " nm" : i > 4 ? " role" : "")}>{w}</span>
      ))}
    </h1>
  );
}
