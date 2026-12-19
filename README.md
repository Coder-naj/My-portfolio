# Abdullah · Portfolio

Personal portfolio of **Md. Zillur Rahman (Abdullah)**, brand & motion designer from Pabna, Bangladesh, who also builds web apps.

**Live:** https://coder-naj.github.io/My-portfolio/

## What's inside
- Hero, about, services, tools, experience and contact sections
- Projects: THREE / threshop.com, Guru, PhysiStep, Futuristic CV, Weather App, Movie Explorer, each with details and links
- Accent colour switcher, optional sound effects, smooth scrolling (Lenis) and GSAP animations
- Contact form opens the visitor's email app (no backend, nothing stored)

## Edit the content
All text lives in [`src/data/portfolioData.js`](src/data/portfolioData.js): profile, projects, services, skills and experience.

## Run locally
```bash
npm ci
npm run dev      # http://localhost:5173/My-portfolio/
npm run build    # production build in dist/
npm run lint
```

## Deploy
Every push to `main` builds the site and publishes it to GitHub Pages through `.github/workflows/deploy.yml`.

## Tech
React 19, Vite, Tailwind CSS 4, GSAP, Lenis.
