import { useEffect } from "react";
import { X, Layers, Check, Cpu } from "lucide-react";

/**
 * Modal de ficha técnica basado en el bloque FormModal / DetailScreen de dmr-stack-design.
 * Cabecera fija, cuerpo scrollable y pie fijo con acción clara.
 */
export function ProjectModal({ project, onClose }) {
  useEffect(() => {
    if (!project) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") onClose();
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div className="modal-panel">
        <div className="modal-header">
          <div>
            <div className="modal-meta">
              <span className={`badge badge-${project.statusTone}`}>
                <span className="badge-dot" aria-hidden="true" />
                {project.status}
              </span>
              <span className="mono modal-mode">MODE: {project.mode}</span>
            </div>
            <h3 id="project-modal-title" className="modal-title">
              {project.name}
            </h3>
            <p className="modal-subtitle">{project.client}</p>
          </div>
          <button
            type="button"
            className="btn-icon"
            onClick={onClose}
            aria-label="Cerrar ficha técnica"
          >
            <X size={20} strokeWidth={1.75} />
          </button>
        </div>

        <div className="modal-body">
          <div className="modal-grid">
            <div className="modal-block">
              <h4 className="modal-block-title">Contexto y reto</h4>
              <p className="modal-text">{project.problem}</p>
            </div>
            <div className="modal-block">
              <h4 className="modal-block-title">Solución implementada</h4>
              <p className="modal-text">{project.solution}</p>
            </div>
          </div>

          <div className="modal-section">
            <h4 className="modal-block-title">
              <Layers size={16} strokeWidth={1.75} aria-hidden="true" />
              Módulos y alcance operativo
            </h4>
            <ul className="modal-list">
              {project.modules.map((item) => (
                <li key={item}>
                  <Check size={16} strokeWidth={1.75} className="modal-check" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="modal-section">
            <h4 className="modal-block-title">Arquitectura del ecosistema</h4>
            <div className="modal-ecosystem">
              {project.ecosystem.map((part) => (
                <div key={part.code} className="modal-eco-item">
                  <span className="mono modal-eco-code">{part.code}</span>
                  <strong>{part.title}</strong>
                  <p>{part.detail}</p>
                </div>
              ))}
            </div>
          </div>

          {project.aiPipeline && (
            <div className="modal-section">
              <h4 className="modal-block-title">
                <Cpu size={16} strokeWidth={1.75} aria-hidden="true" />
                Pipeline de reportes inteligentes (3 capas con fallback)
              </h4>
              <div className="modal-pipeline">
                {project.aiPipeline.map((stage) => (
                  <div key={stage.code} className="modal-stage">
                    <div className="modal-stage-head">
                      <span className="badge badge-brand">{stage.layer}</span>
                      <span className="mono modal-eco-code">{stage.code}</span>
                    </div>
                    <strong>{stage.name}</strong>
                    <p>{stage.description}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        <div className="modal-footer">
          <button type="button" className="btn btn-outline" onClick={onClose}>
            Cerrar
          </button>
          <a
            href="#contacto"
            className="btn btn-primary"
            onClick={onClose}
          >
            Consultar un proyecto similar
          </a>
        </div>
      </div>
    </div>
  );
}
