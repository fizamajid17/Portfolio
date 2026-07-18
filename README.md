# Fiza Majid — Portfolio

[![Live Site](https://img.shields.io/badge/live-portfolio--roan--nine--32.vercel.app-FFB648?style=flat-square)](https://portfolio-roan-nine-32.vercel.app)
[![Built with React](https://img.shields.io/badge/built%20with-React-6EE7B7?style=flat-square&logo=react&logoColor=0B0F17)](https://react.dev)
[![Built with Vite](https://img.shields.io/badge/bundler-Vite-8A94A6?style=flat-square&logo=vite&logoColor=FFB648)](https://vitejs.dev)
[![Deployed on Vercel](https://img.shields.io/badge/deployed%20on-Vercel-000000?style=flat-square&logo=vercel)](https://vercel.com)

Personal portfolio site, built with React + Vite and deployed on Vercel.

**Live:** [portfolio-roan-nine-32.vercel.app](https://portfolio-roan-nine-32.vercel.app)

---

## Table of contents

- [About](#about)
- [Features](#features)
- [Tech stack](#tech-stack)
- [Getting started](#getting-started)
- [Project structure](#project-structure)
- [Customizing](#customizing)
- [Deployment](#deployment)
- [Contact](#contact)

## About

I'm a Computer Science student at CET Thalassery (KTU), currently in my 7th semester and interning in full-stack and applied-AI development. This site covers my background, work experience, projects, and skills — including **AeroLedger**, an aviation vendor SLA compliance platform I built with a RAG pipeline for automated contract clause verification.

## Features

- Responsive hero section with profile photo, downloadable resume, and quick stats
- Scroll-reveal animations on each section, driven by `IntersectionObserver`
- Animated skill gauges across six categories — Languages, Full stack, AI/ML, Database & infra, Tools & automation, and CS fundamentals
- Project showcase with tech-stack tags and a featured-project highlight
- Work experience, education, and contact sections
- No external UI library — hand-written CSS with custom properties for theming
- Fully responsive down to mobile, with a fixed social sidebar on desktop

## Tech stack

| Layer      | Tools |
|------------|-------|
| Framework  | React 19, Vite |
| Styling    | Plain CSS (custom properties, no framework) |
| Fonts      | Sora, Inter, JetBrains Mono |
| Hosting    | Vercel |

## Getting started

Clone the repo and install dependencies:

```bash
git clone https://github.com/fizamajid17/Portfolio.git
cd Portfolio
npm install
```

Run the dev server:

```bash
npm run dev
```

Build for production:

```bash
npm run build
```

The production build outputs to `dist/`. Preview it locally with:

```bash
npm run preview
```

## Project structure

```
src/
├── components/       # Nav, Siderail, Hero, About, Experience, Skills, Projects, Education, Contact, Footer
├── hooks/
│   └── useReveal.js  # scroll-reveal IntersectionObserver hook
├── data.js           # skills, projects, education content
├── App.jsx
├── App.css
└── index.css
public/
├── pic.png           # profile photo
├── resume.pdf        # downloadable resume
└── favicon.svg
```

## Customizing

- **Photo** — replace `public/pic.png` with a new image (same filename, or update the `src` in `src/components/Hero.jsx`)
- **Resume** — replace `public/resume.pdf` with an updated version (same filename, no code changes needed)
- **Content** — edit `src/data.js` for skills/projects/education, or edit the relevant component directly for About/Experience/Contact copy
- **Colors** — all theme colors are CSS custom properties at the top of `src/index.css`

## Deployment

This project auto-deploys to Vercel on every push to `main`:

1. Push changes to `main`
2. Vercel picks up the commit and builds automatically (Framework Preset: **Vite**, Build Command: `npm run build`, Output Directory: `dist`)
3. Production URL updates within a couple of minutes

## Contact

- Email: [fizamajid17@gmail.com](mailto:fizamajid17@gmail.com)
- LinkedIn: [linkedin.com/in/fizamajid](https://linkedin.com/in/fizamajid/)
- GitHub: [github.com/fizamajid17](https://github.com/fizamajid17)

---
© 2026 Fiza Majid N — designed & built independently.
