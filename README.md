# Hyder's Portfolio

Professional AI/ML & full-stack engineering portfolio for **Zaglul Hyder** — a static, dependency-free HTML/CSS/JS site.

## Structure

```
HydersFollio/
├── index.html              Home page
├── css/                     style.css (design system), responsive.css, animations.css
├── js/                       main.js (nav/theme/form), animations.js (scroll reveal), utils.js (helpers)
├── assets/                  images, icons, videos, documents (put your real photo, resume PDF, etc. here)
├── pages/                    about, portfolio, skills, experience, resume, contact
├── data/                     projects.json, experience.json, skills.json, testimonials.json (editable source data)
├── deployment/               .gitignore, package.json, config.json
├── robots.txt, sitemap.xml
```

## Running locally

Opening `index.html` directly in a browser works for browsing, but for the best experience (and if you later wire up `fetch()` against the `data/*.json` files) serve it over HTTP:

```bash
cd deployment
npm run serve
# or, from the project root:
npx serve .
```

Then visit `http://localhost:5500`.

## Content still needs your input

Everything technically works, but the following placeholders should be replaced with your real details before publishing:

- **`EDIT_ME` markers** in `pages/experience.html`, `pages/resume.html`, and `data/experience.json` — real company names, dates, and education institution.
- **Testimonials** (`index.html` and `data/testimonials.json`) — currently placeholder quotes; swap in real feedback from colleagues/clients.
- **Project metrics** marked `EDIT_ME` in `pages/portfolio.html` and `data/projects.json` — add real quantified results and GitHub/demo links.
- **Resume PDF** — add your actual resume file at `assets/documents/Zaglul_Hyder_Resume.pdf` (the download button on the Resume page already points there).
- **Profile photo** — the hero section currently uses a "ZH" initials avatar. Drop a photo into `assets/images/profile.jpg` and swap the `.avatar-inner` markup in `index.html` for an `<img>` if you'd prefer a real photo.
- **Contact form backend** — the form validates client-side but doesn't send anywhere yet. Wire it up to Formspree, Netlify Forms, or a custom endpoint (see `deployment/config.json`).
- **Google Analytics** — add your GA4 measurement ID and the tracking snippet once you have one.

## Design

- Dark theme by default with a light-mode toggle (persisted via `localStorage`).
- Palette: deep navy `#0F3460`, cyan `#00D4FF`, tech orange `#FF6B35`, gold `#FFD700` accents.
- Fonts: Poppins (headings), Roboto (body), Fira Code (code/labels) via Google Fonts.
- Fully responsive (mobile-first breakpoints in `css/responsive.css`), scroll-reveal animations, animated skill bars and counters, client-side project/skill search & filtering.

## Deployment

Recommended: **Netlify** (drag-and-drop or Git-connected CI/CD) or **GitHub Pages**. Point your custom domain (`zaglulhyder.com`) at whichever host you choose and enable HTTPS/SSL (both platforms provide this automatically).
