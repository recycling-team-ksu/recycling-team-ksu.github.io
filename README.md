# RECYCLING TEAM — KSU · site

Single-page site, plain HTML/CSS/JS. No build step, no dependencies, no framework.
Drop the folder on any static host and it works.

## Structure
- `index.html` — the whole page, Arabic RTL (`lang="ar" dir="rtl"`).
- `styles.css` — LIGHT edition identity: charcoal `#202522`, teal `#27C4D3`, ground `#EDEFEA`.
- `main.js` — scroll reveals, scroll progress, the processing-path line, video play button.
- `assets/img/` — images prepared from the project PDF (max 1200 px wide, web-optimised).
- `assets/media/steps.mp4` — workshop video, 1024×576, 125 s.
- `assets/portfolio/` — the portfolio file: `recycling-team-ksu-portfolio.pdf` (the download) and
  `page-01.jpg` … `page-15.jpg` (the same file rendered as page images for the in-page reader).
- `assets/img/cover/` — the cover artwork lifted from the portfolio PDF: `mark.png`, `badges.png`,
  `tex-left.png`, `tex-bottom.png`.
- `assets/fonts/` + `assets/fonts.css` — self-hosted Almarai (Arabic) and Space Grotesk (Latin). No external font requests.

## Motion
- Opening: the cover builds itself on the page's own background (mark → brand → rule → headline → pill → tags → KSU band).
- Sections reveal on scroll (opacity + 22 px rise, staggered).
- The processing path draws its teal line as you scroll through it.
- Big figures and images settle in; the machine photos are a snap-scroll rail.
- `prefers-reduced-motion: reduce` turns all of it off.

## Portfolio file (one swap)
The reader shows `assets/portfolio/page-NN.jpg`; the download button serves
`assets/portfolio/recycling-team-ksu-portfolio.pdf`. To switch editions (light to dark or back),
replace that one PDF and re-render its pages over the same file names:

    pdftoppm -jpeg -jpegopt quality=82 -r 110 NEW-EDITION.pdf assets/portfolio/page

Nothing in the markup or CSS changes. Currently wired: the LIGHT edition.

## Deploy
Upload the contents of this folder to any static host (GitHub Pages, Cloudflare Pages,
Netlify, Vercel). No server, no environment variables. Custom domain = point it at the
host and enable HTTPS.

Total weight: ~1.4 MB of images + 11 MB video (video loads only when played).
