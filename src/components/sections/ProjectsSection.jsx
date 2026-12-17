import { ArrowUpRight, Check, Cpu, Layers, Smartphone, Sparkles } from "lucide-react";
import { PROJECTS, UPCOMING_PROJECT } from "../../data/site";
import { SmartImage } from "../ui/SmartImage";

function ProjectVisualFallback({ project }) {
  if (project.id === "dirpoles-4") {
    return (
      <div className="project-fallback">
        <div className="project-fallback-head">
          <span className="mono">DIRPOLES-4 · ARQUITECTURA</span>
          <span className="badge badge-success">5 áreas conectadas</span>
        </div>
        <div className="project-fallback-diagram">
          <div className="diagram-row">
            <span className="diagram-box diagram-box-primary">
              <Layers size={15} strokeWidth={1.75} aria-hidden="true" />
              ERP Web Monolítico
            </span>
            <span className="diagram-box">
              <Smartphone size={15} strokeWidth={1.75} aria-hidden="true" />
              DIRPOLES-APP
            </span>
          </div>
          <div className="diagram-connector" aria-hidden="true" />
          <div className="diagram-ai-box">
            <div className="diagram-ai-title">
              <Cpu size={15} strokeWidth={1.75} aria-hidden="true" />
              <span>Microservicio de reportes inteligentes (B2B)</span>
            </div>
            <div className="diagram-layers">
              <span className="mono">1. Reglas simbólicas</span>
              <span className="mono">2. ML predictivo OLS</span>
              <span className="mono">3. Gemini + Fallback</span>
            </div>
          </div>
        </div>
        <p className="project-fallback-note">
          Psicología, Medicina, Orientación, Discapacidad y Trabajo Social en un mismo núcleo.
        </p>
      </div>
    );
  }

  return (
    <div className="project-fallback">
      <div className="project-fallback-head">
        <span className="mono">FICHAPP · MOBILE-FIRST</span>
        <span className="badge badge-info">Piloto Obelisco FC</span>
      </div>
      <div className="fichapp-mini-grid">
        <div className="fichapp-mini-card">
          <span>Gestión de atletas</span>
          <strong>Expediente y categoría</strong>
        </div>
        <div className="fichapp-mini-card">
          <span>Control en cancha</span>
          <strong>Asistencia de 1 toque</strong>
        </div>
        <div className="fichapp-mini-card">
          <span>Cobranza bimoneda</span>
          <strong className="tabular">USD / VES claro</strong>
        </div>
        <div className="fichapp-mini-card">
          <span>Base visual</span>
          <strong className="mono">dmr-stack-design</strong>
        </div>
      </div>
      <p className="project-fallback-note">
        Producto propio en evolución hacia plataforma SaaS para academias deportivas de Lara.
      </p>
    </div>
  );
}

export function ProjectsSection({ onSelectProject }) {
  return (
    <section id="proyectos" className="section section-surface">
      <div className="container">
        <div className="section-header">
          <h2 className="section-heading">Proyectos construidos en entornos reales</h2>
          <p className="section-lead">
            No mostramos maquetas de adorno. Estos son los sistemas que hemos diseñado, programado y
            llevado a operación real junto a instituciones y organizaciones de Lara.
          </p>
        </div>

        <div className="projects-list">
          {PROJECTS.map((project) => (
            <article key={project.id} className="project-case">
              <div className="project-case-media">
                <SmartImage
                  src={project.images.preview}
                  alt={`Vista previa de ${project.name}`}
                  className="project-case-img"
                  fallback={<ProjectVisualFallback project={project} />}
                />
              </div>

              <div className="project-case-body">
                <div className="project-case-meta">
                  <span className={`badge badge-${project.statusTone}`}>
                    <span className="badge-dot" aria-hidden="true" />
                    {project.status}
                  </span>
                  <span className="mono project-mode-tag">
                    {project.modeLabel}
                  </span>
                </div>

                <div className="project-case-title-row">
                  <SmartImage
                    src={project.images.logo}
                    alt={`Logo de ${project.name}`}
                    className="project-inline-logo"
                  />
                  <h3 className="project-case-title">{project.name}</h3>
                </div>

                <p className="project-case-client">{project.client}</p>
                <p className="project-case-summary">{project.summary}</p>

                <ul className="project-highlights">
                  {project.modules.slice(0, 4).map((item) => (
                    <li key={item}>
                      <Check size={15} strokeWidth={1.75} className="project-check" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="project-case-footer">
                  <div className="project-tags">
                    {project.stackTags.map((tag) => (
                      <span key={tag} className="project-tag">
                        {tag}
                      </span>
                    ))}
                  </div>

                  <button
                    type="button"
                    className="btn btn-outline btn-sm"
                    onClick={() => onSelectProject(project)}
                  >
                    Inspeccionar arquitectura
                    <ArrowUpRight size={15} strokeWidth={1.75} aria-hidden="true" />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Hoja de ruta sobria para próximos productos propios */}
        <aside className="upcoming-banner" aria-label="Próximo proyecto en desarrollo">
          <div className="upcoming-banner-head">
            <span className="badge badge-brand">
              <Sparkles size={13} strokeWidth={1.75} aria-hidden="true" />
              {UPCOMING_PROJECT.target}
            </span>
            <span className="mono upcoming-status">{UPCOMING_PROJECT.status}</span>
          </div>
          <div className="upcoming-banner-content">
            <h3>{UPCOMING_PROJECT.name}</h3>
            <p>{UPCOMING_PROJECT.description}</p>
          </div>
        </aside>
      </div>
    </section>
  );
}
