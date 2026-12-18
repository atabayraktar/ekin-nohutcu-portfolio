# Ekin Nohutçu Portfolio

Portfolio website for Ekin Nohutçu, a game developer and project manager. It shows Ekin's projects, skills, experience and contact details.

**Live:** https://www.ekinnohutcu.com

## Pages

- **Home:** intro, featured projects, skills, a short about-me and contact
- **Projects:** every project as a card; clicking one opens a detail modal with links (App Store, Play Store, YouTube, web)
- **About me:** bio, skills, experience, education and certificates

## Features

- Dark, code-editor style design built on the Fira Code font
- Project data lives in one JSON file (`public/data.json`); adding a project needs no code change
- Smooth scrolling (Lenis) and scroll-in reveal animations, which turn off when the visitor prefers reduced motion
- Background shapes that keep going down the side gutters on long pages, without covering content
- Responsive layout for desktop, tablet, mobile and landscape phones
- SEO: meta tags, Open Graph, Twitter cards and Person structured data
- Images converted to WebP and resized with scripts in `scripts/`

## Tech stack

| | |
|---|---|
| Framework | Next.js (Pages Router, static export) |
| UI | React |
| Styling | Sass (SCSS) |
| Scrolling | Lenis |
| Hosting | Firebase Hosting |

## Running it

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # static output: out/
npm run preview    # serve out/ locally
firebase deploy    # publish out/ to Firebase Hosting
```

Pages are in `src/pages/`, components in `src/components/`, styles in `src/styles/`.
