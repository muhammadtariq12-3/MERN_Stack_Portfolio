import { store } from "../lib/store";
import { useMode } from "../lib/theme";

export default function DndToggle() {
  const [mode, setMode] = useMode();
  const on = mode === "bw";
  return (
    <button
      type="button"
      className={"dnd" + (on ? " on" : "")}
      aria-label="Black and white mode"
      aria-pressed={on}
      title="Black & White mode"
      onClick={() => setMode(on ? (store.get("theme", "dark") === "light" ? "light" : "dark") : "bw")}
    >
      <svg className="sun-icon" viewBox="0 0 24 24" aria-hidden="true">
        <circle cx="12" cy="12" r="4" />
        <path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42" />
      </svg>
    </button>
  );
}
