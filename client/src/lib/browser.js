// Browser helpers: "Open in Chrome" aur "Copy link"
const ua = () => (typeof navigator === "undefined" ? "" : navigator.userAgent);
export const absUrl = (u) => (typeof location === "undefined" ? u : new URL(u, location.origin).href);

// Android: Chrome app intent, iPhone: googlechrome://, Computer: current browser ka naya tab
export function chromeUrl(u) {
  const abs = absUrl(u);
  if (/Android/i.test(ua())) return "intent://" + abs.replace(/^https?:\/\//, "") + "#Intent;scheme=" + (abs.startsWith("https") ? "https" : "http") + ";package=com.android.chrome;end";
  if (/iPhone|iPad|iPod/i.test(ua())) return abs.replace(/^https:/, "googlechromes:").replace(/^http:/, "googlechrome:");
  return abs;
}
export const copyText = (t) => (navigator.clipboard ? navigator.clipboard.writeText(t).then(() => true).catch(() => false) : Promise.resolve(false));
