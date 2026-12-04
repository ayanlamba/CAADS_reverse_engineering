# NEXORA storefront (reconstruction)

React + Vite + TypeScript. No backend; all data is local mock data.

    npm install
    npm run dev      # http://localhost:5173
    npm run build    # type-check + production build
    npm run preview

Routes: `/`, `/products` (`?category=smartphones`, `?new=1`, `?q=`), `/products/:slug` (e.g. `bose-quietcomfort-45`), `/pc-builder`, `/offers`, `/login`.
`vercel.json` rewrites all paths to `index.html` so refreshes work.

Notes: product imagery is generated SVG (src/Art.tsx) — no original assets were available. Demo login: arjun@example.com / User@123 (local only). Pages not in the evidence (register, reset, About/FAQ) are placeholders. Review quotes on the home page are placeholder copy.

Images: real product photos in `public/img/` come from Wikimedia Commons (free licences; some require attribution — see each file's page on commons.wikimedia.org). Replace any `pN.jpg` to change an image; the app falls back to a drawn SVG if a file is missing.
