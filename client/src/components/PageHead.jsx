import BackButton from "./BackButton.jsx";

export default function PageHead({ title, sub }) {
  return (
    <header className="banner">
      <div className="bwrap"><BackButton /></div>
      <h1>{title}</h1>
      <p>{sub}</p>
    </header>
  );
}
