import { useState } from "react";
import {
  CheckCircle2,
  Cpu,
  Layers,
  MapPin,
  Plus,
  ShieldCheck,
  Smartphone,
  Sliders,
} from "lucide-react";
import { SITE_CONFIG } from "../../data/site";

const SHOWCASE_TABS = [
  { id: "dirpoles", label: "DIRPOLES-4", icon: Cpu },
  { id: "fichapp", label: "FichApp", icon: Smartphone },
  { id: "tokens", label: "Sistema 85/12/3", icon: Sliders },
];

export function Hero({ theme, onToggleTheme }) {
  const [activeTab, setActiveTab] = useState("dirpoles");
  const [simulateLlmOutage, setSimulateLlmOutage] = useState(false);

  return (
    <section id="inicio" className="hero">
      <div className="container hero-grid">
        <div className="hero-copy">
          <div className="hero-location">
            <MapPin size={15} strokeWidth={1.75} aria-hidden="true" />
            <span>
              {SITE_CONFIG.location} — {SITE_CONFIG.availability}
            </span>
          </div>

          <h1 className="hero-title">
            Software diseñado para perdurar, no solo para salir del paso.
          </h1>

          <p className="hero-description">
            En DMR Stack construimos sistemas ERP, plataformas SaaS móviles y automatizaciones con
            arquitectura limpia, diseño consistente e inteligencia artificial con respaldo real. Sin
            código desechable ni dependencias frágiles.
          </p>

          <div className="hero-actions">
            <a href="#contacto" className="btn btn-primary">
              Conversar sobre un proyecto
            </a>
            <a href="#proyectos" className="btn btn-ghost">
              Explorar casos reales
            </a>
          </div>

          <dl className="hero-proof-list">
            <div className="hero-proof-item">
              <dt>DIRPOLES-4</dt>
              <dd>ERP institucional, app móvil y reportes IA en 3 capas</dd>
            </div>
            <div className="hero-proof-item">
              <dt>FichApp</dt>
              <dd>SaaS mobile-first en fase piloto con Obelisco FC</dd>
            </div>
            <div className="hero-proof-item">
              <dt>dmr-stack-design</dt>
              <dd>Sistema propio claro/oscuro bajo regla 85/12/3</dd>
            </div>
          </dl>
        </div>

        {/* Punto focal visual único: visor interactivo real de nuestra ingeniería */}
        <div className="showcase" aria-label="Demostración interactiva de proyectos y arquitectura">
          <div className="showcase-tabs" role="tablist" aria-label="Vistas técnicas">
            {SHOWCASE_TABS.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  className={`showcase-tab ${isActive ? "showcase-tab-active" : ""}`}
                  onClick={() => setActiveTab(tab.id)}
                >
                  <Icon size={15} strokeWidth={1.75} aria-hidden="true" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>

          <div className="showcase-body" role="tabpanel">
            {activeTab === "dirpoles" && (
              <div className="showcase-panel">
                <div className="showcase-panel-head">
                  <div>
                    <h2 className="showcase-title">Microservicio de reportes DIRPOLES-4</h2>
                    <p className="showcase-subtitle">
                      Conexión backend a backend para Bienestar Estudiantil (5 áreas activas).
                    </p>
                  </div>
                  <span className={`badge ${simulateLlmOutage ? "badge-warning" : "badge-success"}`}>
                    <span className="badge-dot" aria-hidden="true" />
                    {simulateLlmOutage ? "Fallback activo" : "Pipeline operativo"}
                  </span>
                </div>

                <div className="pipeline-stack">
                  <div className="pipeline-node">
                    <div className="pipeline-node-head">
                      <span className="mono pipeline-code">CAPA 1 · REGLAS</span>
                      <span className="pipeline-status tabular">100 % determinista</span>
                    </div>
                    <strong>IA simbólica basada en reglas</strong>
                    <p>Valida citas psicológicas, stock médico y criterios de becas sin alucinaciones.</p>
                  </div>

                  <div className="pipeline-node">
                    <div className="pipeline-node-head">
                      <span className="mono pipeline-code">CAPA 2 · ML OLS</span>
                      <span className="pipeline-status tabular">Regresión lineal</span>
                    </div>
                    <strong>IA predictiva con algoritmo OLS</strong>
                    <p>Proyecta demanda mensual de consultas e inventarios a partir de histórico real.</p>
                  </div>

                  <div
                    className={`pipeline-node ${
                      simulateLlmOutage ? "pipeline-node-fallback" : "pipeline-node-active"
                    }`}
                  >
                    <div className="pipeline-node-head">
                      <span className="mono pipeline-code">
                        {simulateLlmOutage ? "CAPA 3 · CLIENTE SIMULADO" : "CAPA 3 · GEMINI LLM"}
                      </span>
                      <span className="pipeline-status">
                        {simulateLlmOutage ? "Respaldo automático" : "Redacción ejecutiva"}
                      </span>
                    </div>
                    <strong>
                      {simulateLlmOutage
                        ? "Cliente simulado mantiene el reporte operativo"
                        : "IA generativa con Gemini + respaldo integrado"}
                    </strong>
                    <p>
                      {simulateLlmOutage
                        ? "La API externa dejó de responder. El servicio ensambló el reporte estructurado usando las capas 1 y 2 sin interrumpir al equipo."
                        : "Convierte las métricas validadas en un informe claro y humano listo para toma de decisiones."}
                    </p>
                  </div>
                </div>

                <div className="showcase-control-bar">
                  <span className="showcase-control-hint">
                    <ShieldCheck size={16} strokeWidth={1.75} aria-hidden="true" />
                    Prueba la resiliencia del servicio
                  </span>
                  <button
                    type="button"
                    className="btn btn-outline btn-sm"
                    onClick={() => setSimulateLlmOutage((prev) => !prev)}
                  >
                    {simulateLlmOutage ? "Restaurar Gemini LLM" : "Simular caída del LLM"}
                  </button>
                </div>
              </div>
            )}

            {activeTab === "fichapp" && (
              <div className="showcase-panel">
                <div className="showcase-panel-head">
                  <div>
                    <h2 className="showcase-title">FichApp — Vista mobile-first</h2>
                    <p className="showcase-subtitle">
                      Piloto administrativo para la academia Obelisco FC en Barquisimeto.
                    </p>
                  </div>
                  <span className="badge badge-info">
                    <span className="badge-dot" aria-hidden="true" />
                    by DMR Stack
                  </span>
                </div>

                {/* Maqueta fiel al arquetipo HubScreen + DataCard de dmr-stack-design */}
                <div className="mobile-preview-frame">
                  <div className="mobile-hero-header">
                    <div className="mobile-hero-top">
                      <div>
                        <span className="mobile-hero-eyebrow">Obelisco FC · Sub-15</span>
                        <strong className="mobile-hero-title">Resumen de academia</strong>
                      </div>
                      <span className="mobile-pill tabular">USD / VES</span>
                    </div>
                  </div>

                  <div className="mobile-content">
                    <div className="mobile-kpis">
                      <div className="mobile-kpi-card">
                        <span className="mobile-kpi-label">Asistencia hoy</span>
                        <strong className="mobile-kpi-value tabular">92 %</strong>
                      </div>
                      <div className="mobile-kpi-card">
                        <span className="mobile-kpi-label">Atletas solventes</span>
                        <strong className="mobile-kpi-value tabular">48 / 52</strong>
                      </div>
                    </div>

                    <div className="mobile-datacard">
                      <div className="mobile-datacard-head">
                        <div className="mobile-avatar" aria-hidden="true">
                          MC
                        </div>
                        <div className="mobile-datacard-meta">
                          <strong>Mateo Camacho</strong>
                          <span>Categoría Sub-15 · Mensualidad</span>
                        </div>
                        <span className="badge badge-success">Solvente</span>
                      </div>
                      <div className="mobile-datacard-body tabular">
                        <span>Asistencias: 14 / 15</span>
                        <span>Pago verificado</span>
                      </div>
                      <div className="mobile-datacard-foot">
                        <span className="mobile-action-link">Ver ficha</span>
                        <span className="mobile-action-link">Registrar asistencia</span>
                      </div>
                    </div>

                    <div className="mobile-fab-row">
                      <span className="mobile-caption">
                        Contraste verificado: tinta #0A1136 sobre acento #26D3B4
                      </span>
                      <span className="mobile-fab" aria-hidden="true" title="Acción rápida única">
                        <Plus size={18} strokeWidth={2} />
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === "tokens" && (
              <div className="showcase-panel">
                <div className="showcase-panel-head">
                  <div>
                    <h2 className="showcase-title">Regla visual 85 / 12 / 3 en vivo</h2>
                    <p className="showcase-subtitle">
                      Esta misma web consume los tokens oficiales de dmr-stack-design.
                    </p>
                  </div>
                  <span className="mono showcase-theme-pill">
                    theme: {theme}
                  </span>
                </div>

                <div className="ratio-bar" aria-label="Distribución de color 85% neutro, 12% estructura, 3% acento">
                  <div className="ratio-segment ratio-neutral">
                    <span className="tabular">85 % neutro</span>
                  </div>
                  <div className="ratio-segment ratio-structure">
                    <span className="tabular">12 %</span>
                  </div>
                  <div className="ratio-segment ratio-accent" title="3 % chispa menta #26D3B4" />
                </div>

                <div className="token-grid">
                  <div className="token-row">
                    <span className="token-swatch token-swatch-canvas" />
                    <div>
                      <strong className="mono">--bg-canvas</strong>
                      <span>Lienzo base libre de ruido visual</span>
                    </div>
                    <span className="mono tabular token-hex">
                      {theme === "dark" ? "#0A1136" : "#F8F9FA"}
                    </span>
                  </div>

                  <div className="token-row">
                    <span className="token-swatch token-swatch-primary" />
                    <div>
                      <strong className="mono">--brand-primary</strong>
                      <span>Un único CTA dominante por vista</span>
                    </div>
                    <span className="mono tabular token-hex">
                      {theme === "dark" ? "#26D3B4" : "#0A1136"}
                    </span>
                  </div>

                  <div className="token-row">
                    <span className="token-swatch token-swatch-interactive" />
                    <div>
                      <strong className="mono">--brand-interactive</strong>
                      <span>Enlaces, filtros y pestañas activas</span>
                    </div>
                    <span className="mono tabular token-hex">
                      {theme === "dark" ? "#2CC4DF" : "#008BA5"}
                    </span>
                  </div>

                  <div className="token-row">
                    <span className="token-swatch token-swatch-accent" />
                    <div>
                      <strong className="mono">--brand-accent</strong>
                      <span>Foco e indicadores con tinta #0A1136</span>
                    </div>
                    <span className="mono tabular token-hex">#26D3B4</span>
                  </div>
                </div>

                <div className="showcase-control-bar">
                  <span className="showcase-control-hint">
                    <CheckCircle2 size={16} strokeWidth={1.75} aria-hidden="true" />
                    Cero hexadecimales sueltos en pantallas
                  </span>
                  <button
                    type="button"
                    className="btn btn-outline btn-sm"
                    onClick={onToggleTheme}
                  >
                    {theme === "dark" ? "Probar modo claro" : "Probar modo oscuro"}
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
