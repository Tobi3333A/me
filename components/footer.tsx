import { site } from "@/lib/data";

export function Footer() {
  return (
    <footer className="content-frame site-footer" id="contact">
      <nav className="footer-nav" aria-label="Social and contact links">
        {site.socials.map((social) => (
          <a
            key={social.label}
            href={social.href}
            className="link-quiet"
            target={social.href.startsWith("mailto:") ? undefined : "_blank"}
            rel={social.href.startsWith("mailto:") ? undefined : "noopener noreferrer"}
          >
            {social.label}
          </a>
        ))}
      </nav>
    </footer>
  );
}
