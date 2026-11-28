import { mailtoUrl, openCompose } from "../lib/mail";

// Email link: computer par Gmail compose, phone par mail app (JS na chale to normal mailto)
export default function MailLink({ subject, body, children, ...rest }) {
  return <a href={mailtoUrl({ subject, body })} onClick={(e) => openCompose(e, { subject, body })} {...rest}>{children}</a>;
}
