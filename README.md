# Ekin Nohutçu

Portfolio website for Ekin Nohutçu, a game developer and project manager. It shows Ekin's projects, skills, experience and contact details.

**Live:** https://www.ekinnohutcu.com

## What's in it

- **Home:** intro, featured projects, skills, a short about-me and contact
- **Projects:** every project as a card; clicking one opens a detail modal with links (App Store, Play Store, YouTube, web)
- **About me:** bio, skills, experience, education and certificates
- Dark, code-editor style design built on the Fira Code font
- Project data lives in one JSON file (`public/data.json`), so adding a project needs no code change
- Smooth scrolling and scroll-in reveal animations, turned off for visitors who prefer reduced motion
- Background shapes that keep going down the side gutters on long pages, without covering content
- Responsive layout for desktop, tablet, mobile and landscape phones
- SEO: meta tags, Open Graph, Twitter cards and Person structured data

## Tech stack

| | |
|---|---|
| Framework | Next.js (Pages Router), React |
| Styling | Sass (SCSS) |
| Scrolling | Lenis |
| Hosting | Firebase Hosting (static export) |

## Running it

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # static output: out/
npm run preview    # serve out/ locally
firebase deploy
```

Pages live in `src/pages/`, project data in `public/data.json`, image scripts in `scripts/`.
