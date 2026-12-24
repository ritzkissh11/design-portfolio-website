# Kishore Khaware — design portfolio

A single-page portfolio website for Kishore Khaware, hands-on design leader for AI-first enterprise products.

## What's in it
- Hero with an illustrated agent chat ("Agents propose. People decide.")
- Six case files — Mesh.ai, ServiceNow, SolarWinds, Freshworks, Klaar, Times Card — as gradient cards that tilt under the cursor, count up their headline number, and flip in 3D to show the description, takeaway and results
- Career path, four design beliefs (tabbed), impact grid, recommendations, talks and contact

## Editing
Everything lives in `index.html` (plain HTML, CSS and JavaScript, no build step).
- Case cards, career path and beliefs are arrays near the bottom of the file.
- To switch on the email and CV buttons, set `EMAIL` and `CV_URL` at the top of the script.

## Publishing with GitHub Pages
Settings → Pages → Build and deployment → Deploy from a branch → `main` / root. The site will appear at `https://ritzkissh11.github.io/Design-Portfolio-Website/`.
