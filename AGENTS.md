# AGENTS.md

Static GitHub Pages site for a French nail salon ("Jacqueline Ongles Nancy", Nancy, France).

## Verify changes
No build, test, lint, or package manager. After editing, verify manually:
- open `index.html` / `merci.html` in a browser, or serve locally: `python3 -m http.server 8000`
- push to `main` to deploy via GitHub Pages (no build step)

## Hard facts to remember
- Site copy is **French** (do not translate/rewrite it). Code comments are in **Russian** — keep that style.
- Business identity reused across files: phone `07 66 04 55 05` (`tel:`), WhatsApp `wa.me/33766045505`, Instagram `@jacqueline_ongles_nancy`, address `54140 Jarville-la-Malgrange`.
- Contact form posts to `formsubmit.co`; hidden `_next` field redirects to `merci.html`. Don't change the email or `_next` URL without asking.
- Bootstrap 5.3.3 + Bootstrap Icons are loaded from jsdelivr CDN (no local deps).

## The main trap: colors are defined in TWO places
The palette (`--bg-dark`, `--bg-light`, `--card-bg`, `--accent-pink`, `--text-dark`, `--text-light`) is duplicated:
- `style.css` `:root` — used by `index.html`
- inline `<style>` in `merci.html` (which does NOT link `style.css`)

Any palette change must be applied to **both** files.

## Conventions
- Custom look lives in `style.css` (classes like `.btn-pink`, `.promo-card`, `.social-float-btn`, `.back-to-top`, `.bg-light-section`) — keep markup classes consistent with these names.
- New icons come from Bootstrap Icons (`bi-*`); new layout utilities from Bootstrap classes.
- Images are referenced relative from `img/` (keep existing filenames; new files go in `img/`).
- Favicon: `img/favicon.svg`, linked as `<link rel="icon" type="image/svg+xml">` in both pages.
