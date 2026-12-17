# DMR Stack — Sitio Web Corporativo

Sitio informativo oficial de **DMR Stack**, construido en React + Vite (JavaScript) siguiendo la arquitectura visual y de tokens de `.antigravity/SKILLS/dmr-stack-design/`.

## Desarrollo local

```bash
npm install
npm run dev
```

## Compilación para producción

```bash
npm run build
npm run preview
```

## Dónde colocar logos y fotos reales

1. Pega tus archivos dentro de `public/images/` (consulta `public/images/README.md` para ver los nombres esperados: `dmr-logo-light.png`, `dmr-logo-dark.png`, `fichapp-preview.png`, `dirpoles-preview.png`, `team-daniel.jpg`, `team-michelle.jpg`, `team-roberth.jpg`).
2. Para editar textos, agregar nuevos proyectos (como el próximo POS + ERP) o activar tu número de WhatsApp, modifica únicamente `src/data/site.js`.

## Despliegue en Vercel o Cloudflare Pages

- **Build command:** `npm run build`
- **Output directory:** `dist`
- **Framework preset:** `Vite`
