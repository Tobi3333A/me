import { site } from "@/lib/data";

export function Footer() {
  return (
    <footer className="content-frame site-footer" id="contact">
      <nav className="footer-nav" aria-label="Social and contact links">
        {site.socials.map((social) => {
          const opensNewTab = !social.href.startsWith("mailto:");

          return (
            <a
              key={social.label}
              href={social.href}
              className="link-quiet"
              target={opensNewTab ? "_blank" : undefined}
              rel={opensNewTab ? "noopener noreferrer" : undefined}
            >
              {social.label}
            </a>
          );
        })}
      </nav>
    </footer>
  );
}
