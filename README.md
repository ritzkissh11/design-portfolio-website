# Kishore Khaware — design portfolio

A single-page portfolio website for Kishore Khaware, hands-on design leader for AI-first enterprise products.

## What's in it
- Hero with a working portfolio guide: visitors ask about projects, experience, AI work, leadership or availability and get answers with links to the matching case card. It's scripted (no API key, works on GitHub Pages); edit its answers in the `kb` array.
- A floating "Ask about my work" button brings the guide back from anywhere on the page
- Six case files — Mesh.ai, ServiceNow, SolarWinds, Freshworks, Klaar, Times Card — as gradient cards that tilt under the cursor, count up their headline number, and flip in 3D to show the description, takeaway and results
- Career path, four design beliefs (tabbed), impact grid, recommendations, talks and contact

## Editing
Everything lives in `index.html` (plain HTML, CSS and JavaScript, no build step).
- Case cards, career path and beliefs are arrays near the bottom of the file.
- Contact emails are in `EMAILS` at the top of the script; the CV button points to `Kishore_Khaware_Resume.pdf` in this repo (replace the file to update it).

## Publishing with GitHub Pages
Settings → Pages → Build and deployment → Deploy from a branch → `main` / root. The site will appear at `https://ritzkissh11.github.io/design-portfolio-website/`.

## New home page (v2)
The redesigned home page is in `v2/` and opens at `https://ritzkissh11.github.io/design-portfolio-website/v2/`. The page at the root is unchanged.
- `v2/index.html`: page content and styles
- `v2/app.js`: case study cards and their links, career dial, portfolio guide answers, interactions
- `v2/fonts.css`, `v2/img/`: embedded fonts and logo images
- The 1-minute previews play from `videos/`, and Download CV opens `Kishore_Khaware_Resume.pdf`, both in the root of this repo
