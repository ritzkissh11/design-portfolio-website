# Kishore Khaware, product design lead

Single-page portfolio, live at https://ritzkissh11.github.io/design-portfolio-website/

Plain HTML, CSS and JavaScript with no build step. GitHub Pages serves the `main` branch from the root.

## Files
- `index.html`: page content and styles
- `app.js`: case study cards and their links, career dial, portfolio guide answers, interactions
- `fonts.css`, `img/`: embedded fonts and logo images
- `videos/`: the 1-minute case study previews
- `Kishore_Khaware_Resume.pdf`: opened by Download CV; replace the file to update it
- `v1/`: the previous portfolio page, which uses `images/` and `videos/` from the root
- `v2/`: forwards to the home page
- `framer/`: component for the Framer site

The Framer site also loads files from `videos/` and `images/`, so keep those folders in place.

## Editing
- Case studies, career path, leadership and talks are lists near the top of `app.js`.
- The guide's scripted answers are in the `FA` list in `app.js`.
- The opening, Impact, recommendations and contact text are in `index.html`.
