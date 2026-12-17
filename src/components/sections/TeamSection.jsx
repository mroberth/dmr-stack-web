import { MapPin } from "lucide-react";
import { SITE_CONFIG, TEAM } from "../../data/site";
import { SmartImage } from "../ui/SmartImage";

export function TeamSection() {
  return (
    <section id="equipo" className="section">
      <div className="container">
        <div className="team-top">
          <div className="section-header team-header">
            <h2 className="section-heading">Quiénes están detrás de DMR Stack</h2>
            <p className="section-lead">
              DMR nace de las iniciales de <strong>Daniel</strong>, <strong>Michelle</strong> y{" "}
              <strong>Roberth</strong>. Unimos ingeniería de sistemas, pruebas rigurosas y auditoría
              de negocio desde Barquisimeto para construir software en el que se pueda confiar.
            </p>
          </div>

          <div className="team-origin-box">
            <div className="team-origin-head">
              <MapPin size={16} strokeWidth={1.75} aria-hidden="true" />
              <strong>{SITE_CONFIG.location}</strong>
            </div>
            <p>
              Atendemos empresas, academias e instituciones en Lara y trabajamos de forma remota con
              equipos fuera de la ciudad.
            </p>
          </div>
        </div>

        <div className="team-grid">
          {TEAM.map((member) => (
            <article key={member.id} className="team-member">
              <div className="team-avatar-wrap">
                <SmartImage
                  src={member.photo}
                  alt={member.name}
                  className="team-photo"
                  fallback={
                    <div className="team-initial-avatar" aria-hidden="true">
                      <span>{member.initial}</span>
                    </div>
                  }
                />
                <div>
                  <h3 className="team-name">{member.name}</h3>
                  <p className="team-role">{member.role}</p>
                </div>
              </div>
              <p className="team-focus">{member.focus}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
