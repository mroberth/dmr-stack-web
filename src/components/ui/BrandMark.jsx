import { useEffect, useState } from "react";
import { SITE_CONFIG } from "../../data/site";

/**
 * Logotipo de DMR Stack.
 * Intenta cargar /images/dmr-logo-light.png (o dark según tema).
 * Si todavía no has colocado los archivos de imagen, muestra el isotipo
 * geométrico oficial construido exclusivamente con tokens del sistema.
 */
export function BrandMark({ theme = "light", compact = false }) {
  const [imgFailed, setImgFailed] = useState(false);
  const logoSrc = theme === "dark" ? SITE_CONFIG.logos.dark : SITE_CONFIG.logos.light;

  useEffect(() => {
    setImgFailed(false);
  }, [logoSrc]);

  if (!imgFailed && logoSrc) {
    return (
      <span className="brand-mark-wrap">
        <img
          src={logoSrc}
          alt="DMR Stack"
          className="brand-mark-img"
          onError={() => setImgFailed(true)}
        />
      </span>
    );
  }

  return (
    <span className="brand-mark-wrap" aria-label="DMR Stack">
      <svg
        width="30"
        height="30"
        viewBox="0 0 32 32"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <rect
          x="1"
          y="1"
          width="30"
          height="30"
          rx="8"
          fill="var(--hero-bg)"
          stroke="var(--border-subtle)"
          strokeWidth="1"
        />
        {/* Tres capas limpias que simbolizan Daniel, Michelle y Roberth + stack técnico */}
        <rect x="7" y="8" width="12" height="3.5" rx="1.75" fill="var(--hero-text)" />
        <rect x="7" y="14.25" width="18" height="3.5" rx="1.75" fill="var(--brand-interactive)" />
        <rect x="7" y="20.5" width="14" height="3.5" rx="1.75" fill="var(--brand-accent)" />
      </svg>
      {!compact && (
        <span className="brand-mark-text">
          <strong>DMR</strong> Stack
        </span>
      )}
    </span>
  );
}
