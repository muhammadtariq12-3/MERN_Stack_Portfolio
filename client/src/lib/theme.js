import { useEffect, useState } from "react";
import { store } from "./store";

// Mode: "dark" | "light" | "bw" (black & white). Menu aur moon/sun button dono isi ko use karte hain.
export const getMode = () => (store.get("bw") === "1" ? "bw" : store.get("theme", "dark") === "light" ? "light" : "dark");

export function setMode(m) {
  const h = document.documentElement;
  h.classList.toggle("bw", m === "bw");
  if (m !== "bw") { h.dataset.theme = m; store.set("theme", m); }
  store.set("bw", m === "bw" ? "1" : "0");
  window.dispatchEvent(new Event("themechange"));
}

export function useMode() {
  const [m, setM] = useState(getMode);
  useEffect(() => {
    const f = () => setM(getMode());
    addEventListener("themechange", f);
    return () => removeEventListener("themechange", f);
  }, []);
  return [m, setMode];
}
