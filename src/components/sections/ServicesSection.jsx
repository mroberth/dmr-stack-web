import { Blocks, Cpu, Layers, Smartphone } from "lucide-react";
import { SERVICES } from "../../data/site";

const SERVICE_ICONS = {
  "custom-erp": Layers,
  "mobile-saas": Smartphone,
  "automation-ai": Cpu,
  "design-architecture": Blocks,
};

export function ServicesSection() {
  return (
    <section id="servicios" className="section section-surface">
      <div className="container">
        <div className="section-header">
          <h2 className="section-heading">Qué construimos para tu organización</h2>
          <p className="section-lead">
            Desde plataformas administrativas completas hasta aplicaciones móviles y flujos
            automatizados. Trabajamos con alcance claro, entregas verificables y código propio listo
            para crecer.
          </p>
        </div>

        <div className="services-matrix">
          {SERVICES.map((service) => {
            const Icon = SERVICE_ICONS[service.id] || Layers;
            return (
              <article key={service.id} className="service-cell">
                <div className="service-icon-box" aria-hidden="true">
                  <Icon size={20} strokeWidth={1.75} />
                </div>
                <h3 className="service-title">{service.title}</h3>
                <p className="service-desc">{service.description}</p>
                <div className="service-deliverable">
                  <span>Resultado:</span> {service.deliverable}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
