# Ashish Naikade: Portfolio

Static portfolio site (plain HTML, CSS, JS). No build step. Hosted free on GitHub Pages.

## Pages
- `index.html`: recruiter-facing portfolio (About, Skills, Experience, Personal Projects, Education, Contact)
- `nexaerp.html`, `nexahrm.html`: personal project pages
- `company.html`: NexaHub (brand for the personal projects)
- `design-system.html`: tokens and components reference
- `404.html`, `robots.txt`, `sitemap.xml`

## Structure
```
assets/
  css/  tokens.css  base.css  components.css  pages.css  responsive.css
  js/   theme.js  nav.js  copy.js  protect.js  ds.js
  images/ashish.jpg   <- add your photo here (exact name)
  resume/Ashish_Naikade_Resume.pdf
```
Change colors, spacing and fonts only in `assets/css/tokens.css`.

## Before publishing
1. Add your photo as `assets/images/ashish.jpg`.
2. Replace `your-email@example.com` with your real email (VS Code: Ctrl+Shift+H, replace in all files).
3. Replace the resume PDF if it changes (keep the file name).

## Deploy
Repo named `ashish-nexahub.github.io`, files at the repo root, then:
`git add . && git commit -m "Update portfolio" && git push`
Settings > Pages > Deploy from branch `main` / root.

## Notes
- Photo protection (no right-click or drag) is a deterrent only; anything shown in a browser can be saved.
- SF Pro cannot be self-hosted (Apple license). The font stack uses SF Pro on Apple devices and Inter elsewhere.
