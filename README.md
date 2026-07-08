# Loujain Muhammed — Portfolio

A pixel-faithful portfolio built with **React + Vite + Tailwind CSS**.

## Run locally
```bash
npm install
npm run dev
```
Then open **http://localhost:5173**

## Build for production
```bash
npm run build
npm run preview
```

## Structure
- `src/components/` — one file per section (Navbar, Hero, Clients, Projects, Skills, Services, Testimonials, CTA, Contact, Footer)
- `src/data.js` — project / skill / service content
- `src/hooks/useReveal.js` + `src/components/Reveal.jsx` — scroll-reveal animation
- `src/assets/` — images
- `tailwind.config.js` — design tokens (colors, fonts, animations)

## Notes
- Fully responsive (desktop / tablet / mobile) with a mobile hamburger menu.
- Smooth scroll-reveal, hover micro-interactions, floating card, rotating badge, testimonial slider, accordion.
- Respects `prefers-reduced-motion`.
- The reference photos carry Unsplash+ watermarks — swap them for your own licensed images in `src/assets/` before publishing.
