import { useState } from "react";
import { Check, Copy, Mail, MapPin, MessageSquare } from "lucide-react";
import { SITE_CONFIG } from "../../data/site";

const PROJECT_TYPES = [
  "Software a medida / ERP",
  "Aplicación móvil o SaaS",
  "Automatización o reportes con IA",
  "Sistema de diseño / Rediseño frontend",
  "Otro requerimiento",
];

function validateField(name, value) {
  const trimmed = value.trim();
  if (name === "nombre") {
    if (!trimmed) return "Indica tu nombre o el de tu organización.";
    if (trimmed.length < 2) return "Escribe al menos 2 caracteres.";
  }
  if (name === "correo") {
    if (!trimmed) return "Necesitamos un correo para responderte.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      return "Ingresa un correo electrónico válido (ej. nombre@empresa.com).";
    }
  }
  if (name === "mensaje") {
    if (!trimmed) return "Cuéntanos brevemente qué necesitas construir o automatizar.";
    if (trimmed.length < 15) return "Agrega un poco más de contexto (mínimo 15 caracteres).";
  }
  return "";
}

export function ContactSection({ onNotify }) {
  const [form, setForm] = useState({
    nombre: "",
    correo: "",
    tipo: PROJECT_TYPES[0],
    mensaje: "",
  });
  const [touched, setTouched] = useState({});
  const [copiedEmail, setCopiedEmail] = useState(false);

  const errors = {
    nombre: validateField("nombre", form.nombre),
    correo: validateField("correo", form.correo),
    mensaje: validateField("mensaje", form.mensaje),
  };

  const isFormValid = !errors.nombre && !errors.correo && !errors.mensaje;

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    setTouched((prev) => ({ ...prev, [name]: true }));
  };

  const buildSummaryText = () => {
    return [
      `Hola equipo DMR Stack,`,
      ``,
      `Nombre / Organización: ${form.nombre.trim()}`,
      `Correo de respuesta: ${form.correo.trim()}`,
      `Tipo de proyecto: ${form.tipo}`,
      ``,
      `Detalles:`,
      form.mensaje.trim(),
    ].join("\n");
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(SITE_CONFIG.email);
      setCopiedEmail(true);
      onNotify({ tone: "success", message: "Correo copiado" });
      setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      onNotify({
        tone: "error",
        message: `No se pudo copiar automáticamente. Escríbenos a ${SITE_CONFIG.email}.`,
      });
    }
  };

  const handleCopySummary = async () => {
    setTouched({ nombre: true, correo: true, mensaje: true });
    if (!isFormValid) {
      onNotify({
        tone: "error",
        message: "Completa los campos marcados antes de copiar el resumen.",
      });
      return;
    }

    try {
      await navigator.clipboard.writeText(buildSummaryText());
      onNotify({ tone: "success", message: "Resumen copiado" });
    } catch {
      onNotify({
        tone: "error",
        message: "Tu navegador bloqueó el portapapeles. Usa el botón de correo.",
      });
    }
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    setTouched({ nombre: true, correo: true, mensaje: true });

    if (!isFormValid) {
      onNotify({
        tone: "error",
        message: "Revisa los campos resaltados para preparar tu consulta.",
      });
      return;
    }

    const subject = encodeURIComponent(`[DMR Stack] ${form.tipo} — ${form.nombre.trim()}`);
    const body = encodeURIComponent(buildSummaryText());
    window.location.href = `mailto:${SITE_CONFIG.email}?subject=${subject}&body=${body}`;
    onNotify({ tone: "success", message: "Borrador abierto en tu correo" });
  };

  const whatsappHref = SITE_CONFIG.whatsappNumber
    ? `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(
        "Hola equipo DMR Stack, quiero conversar sobre un proyecto."
      )}`
    : "";

  return (
    <section id="contacto" className="section section-surface">
      <div className="container">
        <div className="contact-grid">
          <div className="contact-info">
            <h2 className="section-heading">Hablemos sobre tu próximo sistema</h2>
            <p className="section-lead">
              Cuéntanos qué proceso necesitas ordenar, automatizar o lanzar al mercado. Respondemos
              directamente los tres socios para darte una orientación técnica honesta desde el primer
              intercambio.
            </p>

            <div className="contact-channels">
              <div className="contact-channel-row">
                <div className="contact-channel-icon" aria-hidden="true">
                  <Mail size={18} strokeWidth={1.75} />
                </div>
                <div className="contact-channel-body">
                  <span className="contact-channel-label">Correo electrónico</span>
                  <a href={`mailto:${SITE_CONFIG.email}`} className="contact-channel-link">
                    {SITE_CONFIG.email}
                  </a>
                </div>
                <button
                  type="button"
                  className="btn btn-outline btn-sm"
                  onClick={handleCopyEmail}
                >
                  {copiedEmail ? (
                    <>
                      <Check size={15} strokeWidth={1.75} aria-hidden="true" />
                      Copiado
                    </>
                  ) : (
                    <>
                      <Copy size={15} strokeWidth={1.75} aria-hidden="true" />
                      Copiar correo
                    </>
                  )}
                </button>
              </div>

              <div className="contact-channel-row">
                <div className="contact-channel-icon" aria-hidden="true">
                  <MessageSquare size={18} strokeWidth={1.75} />
                </div>
                <div className="contact-channel-body">
                  <span className="contact-channel-label">WhatsApp empresarial</span>
                  {whatsappHref ? (
                    <a
                      href={whatsappHref}
                      target="_blank"
                      rel="noreferrer"
                      className="contact-channel-link"
                    >
                      Escribir por WhatsApp
                    </a>
                  ) : (
                    <span className="contact-channel-muted">{SITE_CONFIG.whatsappStatus}</span>
                  )}
                </div>
              </div>

              <div className="contact-channel-row">
                <div className="contact-channel-icon" aria-hidden="true">
                  <MapPin size={18} strokeWidth={1.75} />
                </div>
                <div className="contact-channel-body">
                  <span className="contact-channel-label">Base operativa</span>
                  <span className="contact-channel-text">
                    {SITE_CONFIG.location} · {SITE_CONFIG.availability}
                  </span>
                </div>
              </div>
            </div>
          </div>

          <form className="contact-form" onSubmit={handleSubmit} noValidate>
            <div className="form-field">
              <label htmlFor="contact-nombre" className="form-label">
                Nombre o empresa
              </label>
              <input
                id="contact-nombre"
                name="nombre"
                type="text"
                className={`form-input ${touched.nombre && errors.nombre ? "form-input-error" : ""}`}
                placeholder="Ej. Academia Obelisco FC o Carlos Pérez"
                value={form.nombre}
                onChange={handleChange}
                onBlur={() => setTouched((prev) => ({ ...prev, nombre: true }))}
                aria-invalid={Boolean(touched.nombre && errors.nombre)}
                aria-describedby="contact-nombre-help"
              />
              <span
                id="contact-nombre-help"
                className={`form-help ${touched.nombre && errors.nombre ? "form-help-error" : ""}`}
              >
                {touched.nombre && errors.nombre
                  ? errors.nombre
                  : "Mínimo 2 caracteres. Para saber con quién conversamos."}
              </span>
            </div>

            <div className="form-field">
              <label htmlFor="contact-correo" className="form-label">
                Correo electrónico
              </label>
              <input
                id="contact-correo"
                name="correo"
                type="email"
                className={`form-input ${touched.correo && errors.correo ? "form-input-error" : ""}`}
                placeholder="nombre@organizacion.com"
                value={form.correo}
                onChange={handleChange}
                onBlur={() => setTouched((prev) => ({ ...prev, correo: true }))}
                aria-invalid={Boolean(touched.correo && errors.correo)}
                aria-describedby="contact-correo-help"
              />
              <span
                id="contact-correo-help"
                className={`form-help ${touched.correo && errors.correo ? "form-help-error" : ""}`}
              >
                {touched.correo && errors.correo
                  ? errors.correo
                  : "Formato válido de correo para enviarte respuesta directa."}
              </span>
            </div>

            <div className="form-field">
              <label htmlFor="contact-tipo" className="form-label">
                Tipo de proyecto
              </label>
              <select
                id="contact-tipo"
                name="tipo"
                className="form-input"
                value={form.tipo}
                onChange={handleChange}
              >
                {PROJECT_TYPES.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
            </div>

            <div className="form-field">
              <label htmlFor="contact-mensaje" className="form-label">
                Resumen del proyecto o problema a resolver
              </label>
              <textarea
                id="contact-mensaje"
                name="mensaje"
                rows={4}
                className={`form-input form-textarea ${
                  touched.mensaje && errors.mensaje ? "form-input-error" : ""
                }`}
                placeholder="Describe brevemente qué proceso quieres digitalizar, qué usuarios lo usarán o qué metas tienes."
                value={form.mensaje}
                onChange={handleChange}
                onBlur={() => setTouched((prev) => ({ ...prev, mensaje: true }))}
                aria-invalid={Boolean(touched.mensaje && errors.mensaje)}
                aria-describedby="contact-mensaje-help"
              />
              <span
                id="contact-mensaje-help"
                className={`form-help ${touched.mensaje && errors.mensaje ? "form-help-error" : ""}`}
              >
                {touched.mensaje && errors.mensaje
                  ? errors.mensaje
                  : "Mínimo 15 caracteres con contexto real de lo que necesitas."}
              </span>
            </div>

            <div className="form-actions">
              <button type="submit" className="btn btn-primary">
                Preparar correo de consulta
              </button>
              <button type="button" className="btn btn-outline" onClick={handleCopySummary}>
                Copiar resumen
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
