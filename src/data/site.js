/* ==========================================================================
   DMR Stack — Datos reales del sitio
   Edita este archivo para agregar nuevos proyectos, activar WhatsApp o
   enlazar tus logos y capturas ubicadas en /public/images/
   ========================================================================== */

export const SITE_CONFIG = {
  brandName: "DMR Stack",
  tagline: "Software, diseño e ingeniería desde Barquisimeto",
  location: "Barquisimeto, estado Lara",
  availability: "Proyectos locales y remotos",
  email: "dmrstackca@gmail.com",
  /* Cuando activen WhatsApp empresarial (o decidan usar un número de contacto),
     colócalo en formato internacional sin signos, por ejemplo: "584121234567" */
  whatsappNumber: "",
  whatsappStatus: "Canal empresarial en configuración",
  /* Rutas opcionales en /public/images/. Si el archivo existe se muestra
     automáticamente; si aún no lo pegas, se usa la versión vectorial integrada. */
  logos: {
    light: "/images/dmr-logo-light.png",
    dark: "/images/dmr-logo-dark.png",
  },
  navLinks: [
    { label: "Proyectos", href: "#proyectos" },
    { label: "Ingeniería", href: "#ingenieria" },
    { label: "Servicios", href: "#servicios" },
    { label: "Equipo", href: "#equipo" },
  ],
};

export const PROJECTS = [
  {
    id: "dirpoles-4",
    name: "DIRPOLES-4",
    mode: "CLIENT",
    modeLabel: "Software a medida",
    status: "En producción institucional",
    statusTone: "success",
    category: "ERP institucional · App móvil · Microservicio IA",
    client: "Departamento de Bienestar Estudiantil — UPTAEB",
    summary:
      "Ecosistema ERP integral que coordina la operación diaria de cinco áreas de atención estudiantil, conectado a una aplicación móvil propia y a un microservicio de reportes inteligentes en tres capas.",
    problem:
      "La gestión de citas, inventarios médicos, expedientes y becas requería unificar cinco dependencias con reglas distintas sin perder trazabilidad ni depender de procesos manuales.",
    solution:
      "Construimos un núcleo ERP web monolítico y estable, extendido con la aplicación móvil DIRPOLES-APP y un microservicio backend a backend dedicado exclusivamente a analítica y generación de reportes confiables.",
    modules: [
      "Psicología y agenda de citas",
      "Medicina e inventarios médicos",
      "Orientación estudiantil",
      "Atención a la discapacidad",
      "Trabajo social y gestión de becas",
    ],
    ecosystem: [
      {
        code: "ERP-CORE",
        title: "Núcleo ERP Web",
        detail: "Control centralizado de expedientes, citas, inventarios y becas por dependencia.",
      },
      {
        code: "DIRPOLES-APP",
        title: "Aplicación móvil",
        detail: "Acceso operativo directo para el ecosistema estudiantil e institucional.",
      },
      {
        code: "AI-REPORT-SVC",
        title: "Microservicio de reportes en 3 capas",
        detail: "Comunicación backend a backend con tolerancia a fallos garantizada.",
      },
    ],
    aiPipeline: [
      {
        layer: "Capa 1",
        code: "SYMBOLIC-RULES",
        name: "IA simbólica basada en reglas",
        description:
          "Evalúa umbrales institucionales, valida consistencia de datos y aplica reglas deterministas antes de emitir conclusiones.",
      },
      {
        layer: "Capa 2",
        code: "ML-OLS",
        name: "IA predictiva con regresión OLS",
        description:
          "Modela tendencias de demanda en citas, consumo de inventario médico y solicitudes con regresión por mínimos cuadrados ordinarios.",
      },
      {
        layer: "Capa 3",
        code: "GEMINI-FALLBACK",
        name: "IA generativa con Gemini + cliente simulado",
        description:
          "Traduce hallazgos técnicos a redacción clara para directivos. Si el LLM externo falla, entra un cliente simulado determinista para que el reporte nunca se detenga.",
      },
    ],
    images: {
      preview: "/images/dirpoles-preview.png",
      logo: "/images/dirpoles-logo.png",
    },
    stackTags: ["ERP Web", "DIRPOLES-APP", "Microservicio B2B", "Reglas + OLS + Gemini"],
  },
  {
    id: "fichapp",
    name: "FichApp",
    mode: "PRODUCT",
    modeLabel: "Producto propio",
    status: "Piloto en Obelisco FC",
    statusTone: "info",
    category: "SaaS mobile-first · Gestión deportiva",
    client: "Producto propio by DMR Stack",
    summary:
      "Plataforma SaaS pensada primero para el teléfono móvil que digitaliza la operación administrativa de academias deportivas en el estado Lara, desde el control de atletas hasta la solvencia y cobranza.",
    problem:
      "Las academias deportivas suelen llevar inscripciones, asistencia en cancha y pagos mensuales en cuadernos o mensajes sueltos, perdiendo visibilidad financiera y tiempo operativo.",
    solution:
      "Diseñamos una aplicación rápida para uso en campo, construida bajo nuestra arquitectura dmr-stack-design: navegación clara con una sola mano, estados inmediatos de pago y proyección de startup escalable.",
    modules: [
      "Registro y ficha completa de atletas",
      "Control rápido de asistencia por sesión",
      "Gestión de mensualidades y solvencia",
      "Manejo bimoneda (USD / VES) con montos alineados",
      "Panel administrativo para coordinadores",
    ],
    ecosystem: [
      {
        code: "MOBILE-FIRST",
        title: "Experiencia táctil en cancha",
        detail: "Flujos rápidos diseñados para entrenadores y administradores desde el celular.",
      },
      {
        code: "PILOT-LARA",
        title: "Validación real en Obelisco FC",
        detail: "Primer prototipo entrando a pruebas con operación administrativa real en Barquisimeto.",
      },
      {
        code: "DMR-DS",
        title: "Arquitectura dmr-stack-design",
        detail: "Base de componentes cerrados, modo claro/oscuro y contraste legible en exteriores.",
      },
    ],
    images: {
      preview: "/images/fichapp-preview.png",
      logo: "/images/fichapp-logo.png",
    },
    stackTags: ["SaaS Mobile-First", "Control de atletas", "Gestión financiera", "by DMR Stack"],
  },
];

export const UPCOMING_PROJECT = {
  name: "Sistema POS + ERP integrado",
  status: "En arquitectura inicial",
  target: "Próximo desarrollo propio",
  description:
    "Un punto de venta conectado de forma nativa a inventario, facturación, compras y control contable en una sola plataforma limpia. Actualmente en etapa de diseño conceptual antes de pasar a código.",
};

export const ENGINEERING_PILLARS = [
  {
    id: "design-system",
    code: "85 / 12 / 3",
    title: "Identidad visual gobernada por tokens, no por improvisación",
    description:
      "Cada interfaz que construimos nace de un sistema cerrado: 85 % lienzo neutro limpio, 12 % estructura e interacción y 3 % acento de marca. Cero estilos sueltos y contraste WCAG verificado tanto en claro como en oscuro.",
  },
  {
    id: "resilient-ai",
    code: "AI-RESILIENCE",
    title: "Inteligencia artificial con arquitectura y respaldo determinista",
    description:
      "No pegamos prompts frágiles en producción. Combinamos reglas de negocio verificables, modelos estadísticos como OLS y modelos de lenguaje con mecanismos de respaldo para que el sistema responda incluso cuando una API externa falla.",
  },
  {
    id: "maintainable-code",
    code: "CLEAN-CORE",
    title: "Código legible que cualquier ingeniero puede mantener mañana",
    description:
      "Frente a la ola de software generado a ciegas que se rompe al primer cambio, priorizamos componentes reutilizables, pruebas desde el backend y una separación clara entre negocio, datos y presentación.",
  },
  {
    id: "business-audit",
    code: "PROCESS-FIRST",
    title: "Auditoría de procesos antes de escribir la primera línea",
    description:
      "Analizamos cómo opera realmente la empresa o institución para automatizar lo que genera valor y eliminar cuellos de botella, evitando construir pantallas bonitas que nadie usa.",
  },
];

export const SERVICES = [
  {
    id: "custom-erp",
    title: "Software a medida y sistemas ERP",
    description:
      "Plataformas administrativas, módulos de inventario, citas, finanzas y control operativo adaptados a las reglas reales de tu organización.",
    deliverable: "Arquitectura web escalable y documentación clara",
  },
  {
    id: "mobile-saas",
    title: "Aplicaciones móviles y productos SaaS",
    description:
      "Productos digitales pensados desde el teléfono móvil para validar rápido en el mercado sin sacrificar orden técnico ni experiencia de usuario.",
    deliverable: "Apps rápidas con diseño preparado para crecer",
  },
  {
    id: "automation-ai",
    title: "Automatizaciones e integración de IA confiable",
    description:
      "Conexión entre sistemas, reportes automatizados y microservicios inteligentes con reglas deterministas, analítica predictiva y tolerancia a fallos.",
    deliverable: "Procesos repetitivos convertidos en flujos auditables",
  },
  {
    id: "design-architecture",
    title: "Sistemas de diseño y arquitectura frontend",
    description:
      "Estandarización de interfaces, tokens claro/oscuro y bibliotecas de componentes para que tu producto mantenga coherencia a lo largo del tiempo.",
    deliverable: "Guía de tokens y componentes reutilizables",
  },
];

export const TEAM = [
  {
    id: "daniel",
    initial: "D",
    name: "Daniel",
    role: "Ingeniería Backend y Pruebas",
    focus:
      "Arquitectura de servidores, modelado de bases de datos, microservicios y pruebas automatizadas para garantizar estabilidad en producción.",
    photo: "/images/team-daniel.jpg",
  },
  {
    id: "michelle",
    initial: "M",
    name: "Michelle",
    role: "Auditoría, Negocios y Estrategia",
    focus:
      "Levantamiento de procesos, auditoría operativa, visión comercial e ideación de producto para que cada desarrollo responda a objetivos reales.",
    photo: "/images/team-michelle.jpg",
  },
  {
    id: "roberth",
    initial: "R",
    name: "Roberth",
    role: "Ingeniería Full Stack y Diseño de Sistemas",
    focus:
      "Desarrollo integral web y móvil, arquitectura frontend y diseño de interfaces bajo el sistema visual de DMR Stack.",
    photo: "/images/team-roberth.jpg",
  },
];

export const DESIGN_TOKENS_PREVIEW = [
  {
    token: "--bg-canvas",
    name: "Lienzo neutro",
    ratio: "85 %",
    lightHex: "#F8F9FA",
    darkHex: "#0A1136",
    role: "Base limpia de lectura",
  },
  {
    token: "--brand-primary",
    name: "Autoridad técnica",
    ratio: "12 %",
    lightHex: "#0A1136",
    darkHex: "#26D3B4",
    role: "Acción principal y estructura",
  },
  {
    token: "--brand-interactive",
    name: "Interacción",
    ratio: "Secundario",
    lightHex: "#008BA5",
    darkHex: "#2CC4DF",
    role: "Enlaces, filtros y estado activo",
  },
  {
    token: "--brand-accent",
    name: "Chispa menta",
    ratio: "3 %",
    lightHex: "#26D3B4",
    darkHex: "#26D3B4",
    role: "Foco, indicadores y contraste #0A1136",
  },
];
