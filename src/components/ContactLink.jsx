export function ContactLink({ icon, text, href }) {
  return (
    <a href={href} className="contact-link">
      {icon} {text}
    </a>
  );
}
