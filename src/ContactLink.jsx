import { contacts } from "./contacts.js";

export default function ContactLink({ type }) {
  const { href, label } = contacts[type];
  const map = type === "Office";
  return (
    <a className="contact-link" href={href}
      target={map ? "_blank" : undefined} rel={map ? "noopener noreferrer" : undefined}
      aria-label={map ? "Open in Google Maps, " + label.replace("\n", ", ") : undefined}>
      {label}
    </a>
  );
}
