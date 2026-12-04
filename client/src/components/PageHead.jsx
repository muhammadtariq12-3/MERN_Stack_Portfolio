import BackButton from "./BackButton.jsx";

export default function PageHead({ title, sub, backTo = "/" }) {
  return (
    <header className="banner">
      <div className="bwrap"><BackButton to={backTo} /></div>
      <h1>{title}</h1>
      <p>{sub}</p>
    </header>
  );
}
