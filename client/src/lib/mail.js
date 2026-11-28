import { site } from "../data/content";

const q = (o) => Object.entries(o).filter(([, v]) => v).map(([k, v]) => k + "=" + encodeURIComponent(v)).join("&");
export const isMobile = () => typeof navigator !== "undefined" && /Android|iPhone|iPad|iPod|Mobi/i.test(navigator.userAgent);

export const mailtoUrl = ({ subject, body } = {}) => "mailto:" + site.email + (subject || body ? "?" + q({ subject, body }) : "");
export const gmailUrl = ({ subject, body } = {}) => "https://mail.google.com/mail/?view=cm&fs=1&" + q({ to: site.email, su: subject, body });
export const outlookUrl = ({ subject, body } = {}) => "https://outlook.live.com/mail/0/deeplink/compose?" + q({ to: site.email, subject, body });

// Computer par Gmail compose window (To/Subject/Body bhara hua) naye tab mein; phone par mail app
export const openCompose = (e, opts) => {
  if (isMobile()) return;
  e.preventDefault();
  window.open(gmailUrl(opts), "_blank", "noopener");
};
