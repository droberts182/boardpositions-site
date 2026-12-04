# BoardPositions.com

Advisory boards for startups and small businesses. Static site served by GitHub Pages from `main`.

## Structure & Editing

- Page content lives in `src/*.html`.
- Shared `<head>`, header, mobile drawer, sticky mobile CTA, and footer live in `build.py`.
- Styles: `assets/site.css`.
- Scripts: `assets/site.js` (navigation, forms, smooth scroll, accordion), `assets/hero.js` (animated boardroom), `assets/journey.js` (how-it-works step progression), `assets/features.js` (feature filters), `assets/builder.js` (interactive board builder), `assets/equity.js` (startup equity calculator), `assets/seats.js` (open seats directory).

## Build

```bash
python3 build.py
```

This compiles `src/*.html` to the repository root and updates `sitemap.xml`.
Bump `ASSET_VERSION` in `build.py` when updating CSS or JS to bust browser caches.
