# salamabdus.com

Astro + React + TypeScript. Pages are pre-built HTML; React loads only for the enquiry form.

## Edit
- `src/data/` – contact details, services, team, guides, FAQs
- Two languages: Bangla text is in `src/data/bn.ts` (services, guides, team, FAQs); fixed page text for both is in `src/data/ui.ts`. Change both languages together.
- `src/views/` – page layouts used by English (`src/pages/`) and Bangla (`src/pages/bn/`), `src/components/` – shared parts, `src/styles/global.css` – design
- `src/assets/photos/` – photos (resized and converted to WebP at build time)
- `public/` – files served as they are (`CNAME`, `robots.txt`, Google verification)

## Run
Needs Node 22 or newer.

    npm install
    npm run dev      # http://localhost:4321
    npm run check && npm run build

## Deploy
Pushing to `main` runs `.github/workflows/deploy.yml`.
In the repository, Settings → Pages → Source must be **GitHub Actions**.
