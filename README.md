# AutoFlow AI

Premium SaaS landing page for **AutoFlow AI** — an AI-driven data automation platform that replaces manual spreadsheet work for sales teams.

## Live Demo

- **Live URL:** _https://autoflow-ai-taupe.vercel.app/_
- **GitHub:** _https://github.com/shivam-singh6110/AutoFlow-AI.git_
- **Demo Video:** _https://drive.google.com/file/d/1QF7Wniu59KCbSkTccDeeX1uuiXNza4nQ/view?usp=drive_link_

## Features (Phase 1 Compliance)

### Feature 1 — Matrix-Driven Pricing & Isolated Currency Switcher

- Multi-dimensional pricing matrix in [`src/config/pricingMatrix.js`](src/config/pricingMatrix.js)
- Monthly / Annual billing with flat **20% annual discount**
- Three currencies: **INR (₹)**, **USD ($)**, **EUR (€)** with regional tariff multipliers
- Price updates via direct DOM `textContent` on refs — **no parent re-renders** when toggling currency or billing

### Feature 2 — Bento-to-Accordion with Context Lock

- Desktop: CSS Grid bento layout with hover tracking
- Mobile: Touch-optimized accordion
- On resize from desktop → mobile, the active bento hover index transfers to the open accordion panel

### SEO & Performance

- Semantic HTML (`header`, `main`, `section`, `footer`, `nav`, `article`)
- Open Graph meta tags, canonical URL, accessible labels
- Page loader completes within **500ms**; micro-interactions 150–200ms ease-out; structural transitions 300–400ms ease-in-out
- Self-hosted fonts via `@fontsource` (no CDN)

## Tech Stack

- React 19 + Vite 6
- Tailwind CSS v4
- Native CSS transitions (no Framer Motion, Radix, Shadcn, HeadlessUI)

## Project Structure

```
src/
├── components/     # Navbar, Hero, Features, Pricing, etc.
├── config/         # pricingMatrix.js
├── hooks/          # useMediaQuery.js
├── assets/         # SVG icons
├── styles/         # CSS variables, animations, global styles
├── App.jsx
└── main.jsx
```
