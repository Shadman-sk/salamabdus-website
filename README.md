# salamabdus.com

Static website (HTML/CSS/JS, no build step).

## Structure
- `index.html` – the page
- `assets/css/style.css`, `assets/js/main.js`, `assets/images/`
- `CNAME` – custom domain for GitHub Pages
- `404.html`, `robots.txt`, `sitemap.xml`, `.nojekyll`

## Deploy (GitHub Pages + Namecheap)
1. Push this folder to a GitHub repo (branch `main`).
2. Repo → Settings → Pages → Source: *Deploy from a branch* → `main` / `/ (root)`. Custom domain: `salamabdus.com`, tick *Enforce HTTPS* once available.
3. Namecheap → Domain List → Manage → Advanced DNS:
   - 4 × `A` record, Host `@`: `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`
   - `CNAME` record, Host `www`: `<your-github-username>.github.io.`
   - Remove the default parking/URL-redirect records.
4. DNS can take from a few minutes to 48 hours.

## Local preview
`python -m http.server 8000` then open http://localhost:8000
