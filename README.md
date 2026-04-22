# Portfolio Template (React + Motion + Three.js)

A modern, single-page portfolio template with polished animations, a branching education “tree”, and an optional Three.js hero background sequence.

## Features

- Sticky animated navbar + active section indicator
- Scroll progress bar
- Hero with motion typography + optional Three.js scene (sequence animation)
- Branching education tree (short + scannable)
- Skills cards, Tech Stack marquee, Projects grid, Contact section
- Respects `prefers-reduced-motion`

## Tech

- React (Create React App)
- React Bootstrap + Bootstrap
- Framer Motion
- Three.js (hero background)

## Getting started

```bash
npm install
npm start
```

Build for production:

```bash
npm run build
```

Run tests:

```bash
npm test -- --watchAll=false
```

## Customize

Quick places to edit:

- Brand/name in navbar: `src/components/NavBar.js`
- Hero headline/subtitle: `src/components/sections/Hero.js`
- Education items: `src/components/sections/Education.js`
- Tech stack list: `src/components/sections/TechStack.js`
- Project cards/links: `src/components/sections/Projects.js`
- Contact email + social links: `src/components/sections/Contact.js`
- Colors/spacing/styles: `src/App.css`

## Three.js notes

The hero scene uses **WebGL2**. If a device/browser only supports WebGL1, the scene will automatically skip (so the page still renders normally).

Edit the sequence timing/keyframes in:

- `src/components/ThreeHeroScene.js` (`keyframes`)

## Deployment

This is a standard CRA app. Deploy the `build/` output to any static host (Vercel, Netlify, GitHub Pages, Cloudflare Pages, etc.).

## License

MIT (recommended). If you want, add a `LICENSE` file and update this section.
