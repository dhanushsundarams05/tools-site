# ToolsSite (Vite + React starter)

## What this contains
- Vite + React app (client-side SPA)
- Example tools: EMI Calculator, Age Calculator
- Simple posts in `src/data/posts/`
- Sitemap generator script (`npm run generate-sitemap`)
- Deployment ready for Cloudflare Pages (static `dist/`)

## Setup (locally)
1. Install Node.js (18+ recommended)
2. In project folder:
   ```bash
   npm install
   npm run dev
   ```
3. Open http://localhost:5173

## Build & Deploy (Cloudflare Pages)
1. `npm run build` → creates `dist/`
2. Push repo to GitHub
3. Create Cloudflare Pages project, connect to repo, build command `npm run build`, output directory `dist`
4. Add AdSense script in `index.html` (replace the placeholder)

## Notes
- This is frontend-only. No backend required.
- For SEO, prerender important pages or switch to SSG later.