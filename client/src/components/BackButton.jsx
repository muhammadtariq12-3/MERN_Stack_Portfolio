import { useNavigate } from "react-router-dom";

// Pichle page par wapas; agar history nahi hai (seedha link se aaye) to Home par
export default function BackButton({ to = "/", label = "← back" }) {
  const nav = useNavigate();
  const go = () => (window.history.state && window.history.state.idx > 0 ? nav(-1) : nav(to));
  return <button type="button" className="backbtn" onClick={go}>{label}</button>;
}
