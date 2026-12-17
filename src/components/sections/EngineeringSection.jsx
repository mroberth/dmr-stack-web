import { DESIGN_TOKENS_PREVIEW, ENGINEERING_PILLARS } from "../../data/site";

export function EngineeringSection({ theme, onToggleTheme }) {
  return (
    <section id="ingenieria" className="section">
      <div className="container">
        <div className="section-header">
          <h2 className="section-heading">
            Ingeniería mantenible frente al software improvisado
          </h2>
          <p className="section-lead">
            Hoy es fácil generar pantallas rápidas con inteligencia artificial que se vuelven
            imposibles de mantener en tres meses. Nuestro enfoque es el opuesto: disciplina técnica,
            sistemas de diseño cerrados y decisiones que resisten el paso del tiempo.
          </p>
        </div>

        <div className="engineering-layout">
          <div className="pillars-list">
            {ENGINEERING_PILLARS.map((pillar) => (
              <div key={pillar.id} className="pillar-row">
                <div className="pillar-code-col">
                  <span className="mono pillar-code">{pillar.code}</span>
                </div>
                <div className="pillar-content-col">
                  <h3 className="pillar-title">{pillar.title}</h3>
                  <p className="pillar-desc">{pillar.description}</p>
                </div>
              </div>
            ))}
          </div>

          <aside className="design-spec-panel" aria-label="Especificación visual de DMR Stack">
            <div className="design-spec-head">
              <div>
                <h3 className="design-spec-title">ADN visual dmr-stack-design</h3>
                <p className="design-spec-sub">
                  Paleta oficial en modo {theme === "dark" ? "oscuro" : "claro"} con contraste WCAG
                  verificado.
                </p>
              </div>
              <button
                type="button"
                className="btn btn-outline btn-sm"
                onClick={onToggleTheme}
              >
                {theme === "dark" ? "Ver en claro" : "Ver en oscuro"}
              </button>
            </div>

            <div className="design-spec-table">
              {DESIGN_TOKENS_PREVIEW.map((item) => (
                <div key={item.token} className="design-spec-row">
                  <div className="design-spec-token">
                    <span
                      className="spec-dot"
                      style={{
                        backgroundColor: `var(${item.token})`,
                      }}
                    />
                    <div>
                      <strong className="mono">{item.token}</strong>
                      <span>{item.role}</span>
                    </div>
                  </div>
                  <div className="design-spec-meta">
                    <span className="tabular spec-ratio">{item.ratio}</span>
                    <span className="mono tabular spec-hex">
                      {theme === "dark" ? item.darkHex : item.lightHex}
                    </span>
                  </div>
                </div>
              ))}
            </div>

            <div className="wcag-sample">
              <div className="wcag-chip">
                <span>Tinta #0A1136 sobre #26D3B4</span>
                <strong className="mono tabular">Contraste &gt; 10:1</strong>
              </div>
              <p className="wcag-note">
                Regla innegociable del sistema: nunca usamos texto blanco sobre el acento menta ni
                texto menta sobre fondos claros.
              </p>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
