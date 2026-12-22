# chuka.design

Portfolio for Chuka, a senior product designer in New York. The page is a dark hero — title, stipple flower, and falling petals — followed by selected work that can switch between a stack and a grid.

## Run

```bash
npm install
npm run dev
```

Before every commit, `npm run lint` and `npm run build` both need to pass with no errors and no new warnings.

## Structure

- `index.html` — document shell and webfonts
- `src/main.jsx` — mounts the app
- `src/App.jsx` — home page, case study routes, header, hero, and selected work
- `src/data/caseStudies.js` — shared case study template content
- `src/index.css` — base element styles
- `src/tokens/tokens.css` — colors, type, spacing, radii, and gradients
- `src/components/` — one job per component: `Name.jsx` with its own `Name.css`
- `src/assets/hero/` — hero artwork
- `src/assets/case-studies/` — project images and video (see the note in that folder)
- `public/` — static files, including the favicon
