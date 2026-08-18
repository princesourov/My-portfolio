# Iqbal Hossain Sourav — Portfolio

A premium, animated personal portfolio built with **React (Vite)**, **Tailwind CSS**, and **Framer Motion**.

## Getting started

```bash
npm install
npm run dev
```

Then open the printed local URL (usually `http://localhost:5173`).

To build for production:

```bash
npm run build
npm run preview
```

## Project structure

```
src/
  components/    Reusable, section-level components (Hero, About, Skills, Projects, ...)
  data/          data.js — all content lives here; edit this file to update copy
  App.jsx        Wires sections together, tracks the active section for the navbar
  index.css      Tailwind layers + custom utilities (glass, gradients, grid background)
public/
  favicon.svg
  resume.pdf     Replace with your real resume (same filename, or update data.js)
```

## Customizing

- **Content** — everything (name, projects, skills, socials, etc.) lives in `src/data/data.js`.
- **Colors / fonts** — design tokens are defined in `tailwind.config.js`.
- **Profile photo** — the hero and about sections currently render your initials inside a
  glass circle as a placeholder. To use a real photo, drop an image into `public/` (e.g.
  `public/profile.jpg`) and swap the placeholder `<div>` in `Hero.jsx` / `About.jsx` for an
  `<img src="/profile.jpg" ... />`.
- **Resume** — replace `public/resume.pdf` with your actual PDF.
- **Contact form** — the form currently shows a success state locally (no backend wired up).
  Connect it to a service like Formspree, EmailJS, or your own API endpoint inside
  `Contact.jsx`'s `handleSubmit`.

## Notes

- Respects `prefers-reduced-motion`.
- Custom cursor glow is disabled on mobile/touch widths.
- Section highlighting in the navbar uses an `IntersectionObserver`.
