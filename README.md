# Iqbal Hossain Sourov · Android Developer

[View the portfolio](https://www.iqbalhossain.codes/) · [Download the résumé](https://www.iqbalhossain.codes/resume.pdf)

[![Portfolio preview with Sourov and the Android and Kotlin symbols](public/social.jpg)](https://www.iqbalhossain.codes/)

A React and Vite portfolio for my Android and web projects. Open a project to see the problem it solves, try a small interaction and follow the link to its source code.

The six previews use sample data in React state. Closing a preview or pressing **Reset** discards changes. They run entirely in the browser, with no access to the apps’ databases. Both contact addresses open email drafts and have separate copy buttons.

## Run locally

Use Node.js 20 or 22 and npm.

```sh
npm ci
npm run dev
```

## Build and preview

```sh
npm run build
npm run preview
```

Deploy the contents of `dist/` at the site root. Fonts, portraits, the social preview and the résumé are served with the site. No environment variables or API keys are needed.

## Update the portfolio

- Edit project descriptions, repository names, contact details and the timeline in `src/data/data.js`.
- Projects and archived work share the technology badges in `Projects.jsx`. Add each technology as an array item and map new names to an SVG in `SkillIcons.jsx`.
- For a new interactive project, register its screen under its project ID in `src/components/Device.jsx`. The project card and the dialog share that screen.
- Update the introduction in `Hero.jsx` and `About.jsx`. The SVG outline in `Portrait.jsx` follows the original dimensions of `public/hero.jpg`. Adjust the outline if the photo changes.
- Edit the grouped skills and descriptions in `src/components/Skills.jsx`. The matching vector symbols in `SkillIcons.jsx` combine Devicons, React Icons and custom illustrations. Use the same skill ID in both files.
- Edit the shared theme and responsive layout in `src/index.css`. Project artwork and preview styles live in `src/components/projects.css`.
- Keep `public/resume.pdf`, `public/social.jpg` (1200 × 630), the metadata in `index.html` and the sitemap in sync with the published site.

## Motion

The **Motion** switch near the social links controls the page animations. By default it follows the device’s reduced motion preference. Tap the portrait to spin the Android and Kotlin icons or scroll down to see the project previews enter. The theme switch uses a circular reveal in browsers with View Transitions support.

Styles and keyframes live in `src/motion.css`. The helpers in `src/motion.js` handle the motion setting, pointer coordinates and section visibility. The duplicate row of tools is decorative and hidden from screen readers. The Skills section uses `src/components/skills.css` for its entrance animations and spotlight. Select a skill by touch, click or keyboard to change the preview.

## Before publishing

Check the navigation at phone and desktop widths. Switch themes and reload, then try the filters and each demo. Test keyboard navigation including Escape, verify the project links, download the résumé, switch library photos, try the skill buttons and check both email addresses.
