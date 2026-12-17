import { SITE_CONFIG } from "../../data/site";
import { BrandMark } from "../ui/BrandMark";

export function Footer({ theme }) {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container footer-inner">
        <div className="footer-brand">
          <BrandMark theme={theme} />
          <p className="footer-tagline">
            Ingeniería de software, diseño de sistemas y automatizaciones desde {SITE_CONFIG.location}.
          </p>
        </div>

        <nav className="footer-nav" aria-label="Enlaces del pie de página">
          {SITE_CONFIG.navLinks.map((item) => (
            <a key={item.href} href={item.href} className="footer-link">
              {item.label}
            </a>
          ))}
          <a href="#contacto" className="footer-link">
            Contacto
          </a>
        </nav>
      </div>

      <div className="container footer-bottom">
        <span className="footer-legal tabular">
          © {currentYear} {SITE_CONFIG.brandName}. Todos los derechos reservados.
        </span>
        {/* Firma discreta oficial según brand-tokens.md (12px, 500, textMuted) */}
        <span className="footer-signature">by DMR Stack</span>
      </div>
    </footer>
  );
}
