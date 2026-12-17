import { useState } from "react";

/**
 * Muestra una imagen ubicada en /public/images/ si existe.
 * Si aún no se ha copiado el archivo o falla al cargar, renderiza el fallback
 * de forma limpia sin dejar imágenes rotas.
 */
export function SmartImage({ src, alt, className = "", fallback = null }) {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    return fallback;
  }

  return (
    <img
      src={src}
      alt={alt}
      className={className}
      loading="lazy"
      onError={() => setFailed(true)}
    />
  );
}
