# Abrar Development — Corporate Platform

Trilingual (**FR / EN / AR-RTL**) corporate landing platform for **Abrar Development** (`https://www.abrardevelopment.com/`), built with [Astro](https://astro.build/), [Tailwind CSS v4](https://tailwindcss.com/), [GSAP](https://gsap.com/), and [Lenis](https://lenis.darkroom.engineering/).

## Features

- **Signature Palette**: Deep Midnight Navy (`#0B1734` / `#1B1B37`) and Crisp Architectural White (`#FFFFFF`) with Mineral Slate (`#687A88`).
- **Official SVG Logo System**: Inline `currentColor` brand mark + official `.svg` project logos.
- **Zero-Form Outbound Attribution**: Every CTA routes visitors to the dedicated project landing page (`chrifia-hills.com`, `chrifiasquare.com`, `yacoubliving.com`, `yacoubbusiness.com`) with UTM & click-ID passthrough.
- **Interactive Tools**: Hero Property Finder Bar, Art de Vivre Ecosystem Switcher, MAD Mortgage Simulator, Horizontal 2007–2025 Heritage Timeline, and Editorial News Reader.
- **Trilingual SEO & RTL**: `/`, `/en/`, `/ar/` (`dir="rtl"`), `hreflang` alternates, JSON-LD schema, and automatic sitemap.

## Local Development

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # astro check + static build in ./dist
npm run preview  # preview ./dist
```

## Deployment (OVH Web Hosting via GitHub Actions)

| Secret Name | Description | Default / Example |
| :--- | :--- | :--- |
| `FTP_SERVER` | OVH FTP server hostname | `ftp.cluster030.hosting.ovh.net` |
| `FTP_USERNAME` | OVH FTP user | `abrar-user` |
| `FTP_PASSWORD` | OVH FTP password | `********` |
| `FTP_SERVER_DIR` | Target server directory | `www/` |
| `PUBLIC_GTM_ID` | Google Tag Manager Container ID | `GTM-PLACEHOLDER` |
| `PUBLIC_META_PIXEL_ID` | Meta Pixel ID | `PIXEL-PLACEHOLDER` |
