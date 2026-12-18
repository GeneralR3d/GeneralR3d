import { socialLinks } from "@/lib/data";

const contactLinks = [
  { label: "GitHub", href: socialLinks.github },
  { label: "LinkedIn", href: socialLinks.linkedin },
  { label: "Substack", href: socialLinks.substack },
  { label: "Medium", href: socialLinks.medium },
  { label: "X", href: socialLinks.x },
];

export function ContactInfo({ idPrefix }: { idPrefix: string }) {
  const emailHeading = `${idPrefix}-email`;
  const linksHeading = `${idPrefix}-links`;

  return (
    <div className="site-contact">
      <section aria-labelledby={emailHeading}>
        <h2 id={emailHeading} className="mb-1 text-(--accent)">
          Email
        </h2>
        <a href={`mailto:${socialLinks.email}`} className="site-nav-link wrap-anywhere">
          {socialLinks.email}
        </a>
      </section>

      <nav aria-labelledby={linksHeading}>
        <h2 id={linksHeading} className="mb-1 text-(--accent)">
          Contact me
        </h2>
        <ul role="list">
          {contactLinks.map(({ label, href }) => (
            <li key={label}>
              <a href={href} target="_blank" rel="noopener noreferrer" className="site-nav-link">
                {label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  );
}
