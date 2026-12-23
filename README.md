# BLACK RNDR Portfolio Website (V1)

Official zero-dependency portfolio website for **BLACK RNDR** (Architectural 3D Visualization Studio, Denpasar, Bali). Built with semantic HTML5, CSS Custom Properties (Warm Obsidian & Champagne Gold v2.2 + Architectural Limestone Light Mode), and clean ES6 JavaScript.

- **Live Free Rp0 URL (GitHub Pages)**: `https://wikdun.github.io/blackrndr/`
- **Optional Cloudflare Pages URL**: `https://blackrndr.pages.dev` (project name: `blackrndr`)
- **Zero Build Step / Zero `node_modules`**: Ready for instant static deploy directly from this folder (8 strictly whitelisted Non-NDA projects + 2027 PDF Lead Magnets).

---

## Folder Structure

```text
portfolio-web/
├── index.html          # Bilingual (EN/ID) gallery-first markup, OpenGraph & JSON-LD schema
├── styles.css          # Official Warm Obsidian & Champagne Gold v2.2 + Limestone Light tokens
├── app.js              # Zero-dependency gallery filter, lightbox, drag slider & brief builder
├── _headers            # Cloudflare Pages immutable asset cache & security headers
├── README.md           # Deployment & maintenance documentation
└── assets/
    └── projects/       # 41 web-optimized (.jpg, <= 1600px, < 350KB) whitelisted non-NDA renders
```

---

## Local Preview

Because all asset paths are strictly relative (`./assets/projects/...`), you can preview locally with Python's built-in HTTP server (no `npm install` required):

```bash
cd "/Users/dwiknawaputra/Library/Mobile Documents/com~apple~CloudDocs/black rndr/portfolio-web"
python3 -m http.server 8080
```

Then open `http://localhost:8080` in your browser.

---

## Rp0 Free Deployment to `https://blackrndr.pages.dev` (Cloudflare Pages)

Cloudflare Pages hosts commercial static portfolio sites at **Rp0/month** with automatic HTTPS, unmetered global CDN bandwidth, and edge nodes in Jakarta, Singapore, Sydney, and Europe.

### Option A: Browser Drag-and-Drop Direct Upload (2 Minutes, No CLI Needed)

1. Sign in (or create a free account) at `https://dash.cloudflare.com`.
2. In the left sidebar, open **Compute (Workers & Pages)** -> click **Create** -> select the **Pages** tab -> click **Upload assets** (Direct Upload).
3. Enter the exact project name:
   ```text
   blackrndr
   ```
   *(This locks your permanent free subdomain `https://blackrndr.pages.dev`).*
4. Drag and drop the contents of the `portfolio-web/` directory (`index.html`, `styles.css`, `app.js`, `_headers`, `assets/`) into the upload box.
5. Click **Deploy site**. Your portfolio goes live worldwide immediately at `https://blackrndr.pages.dev`.

### Option B: 1-Line Terminal Deploy via Wrangler CLI

Run from a temporary shell outside iCloud Drive (or using `npx` without installing local `node_modules`):

```bash
cd "/Users/dwiknawaputra/Library/Mobile Documents/com~apple~CloudDocs/black rndr/portfolio-web"
npx wrangler pages project create blackrndr --production-branch=main
npx wrangler pages deploy . --project-name=blackrndr
```

### Alternative Rp0 Free-Subdomain Hosts (Ready Out of the Box)

Because all paths use `./assets/...`, the same folder also deploys cleanly at zero cost on:
- **Netlify Drop (`https://blackrndr.netlify.app`)**: Drag `portfolio-web/` onto `https://app.netlify.com/drop` and rename site to `blackrndr`.
- **Vercel (`https://blackrndr.vercel.app`)**: Run `npx vercel --prod` and set project name to `blackrndr`.
- **GitHub Pages (`https://blackrndr.github.io`)**: Push `portfolio-web/` contents to the `main` branch of a `blackrndr.github.io` repository.

---

## Post-Deploy Launch Checklist (5 Minutes)

1. **Replace Broken Legacy Link (`black-rndr.myscalev.com`)**: Update Linktree (`linktr.ee/Blackcomp`), Instagram (`@black.rndr`), Threads (`@black.rndr_architectural`), LinkedIn (`Black Rndr`), Behance (`behance.net/Blackrndr`), and Google Maps Business Profile to point to `https://blackrndr.pages.dev`.
2. **Enable Free Analytics (`Rp0`)**: Inside Cloudflare Dashboard -> `blackrndr` Pages project -> **Web Analytics** -> click **Enable** for cookie-free visitor telemetry.
3. **Adding New Whitelisted Projects**:
   - Export clean unwatermarked `.jpg` renders (`max 1600px`, `< 350KB`) into `assets/projects/`.
   - Add a new entry to the `PROJECTS` array at the top of `app.js` (ensure the project is cleared on the BLACK RNDR non-NDA public whitelist).
   - Re-upload or run `npx wrangler pages deploy . --project-name=blackrndr`.
