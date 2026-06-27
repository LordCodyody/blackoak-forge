# Blackoak Forge — website

A small, fast, fully static marketing site for a make-to-order blacksmith selling
traditional hand-forged tools (tongs, hammers, punches, hardy tools) with a gallery
and a commission request flow.

> **Brand name is a placeholder.** "Blackoak Forge" is a stand-in — see
> [Renaming](#renaming) to swap it for the real business name.

## Stack
- Plain **HTML + CSS + JS** — no build step, no framework, no dependencies to ship.
- **Self-hosted fonts** (Oswald + EB Garamond) under `fonts/` — no Google CDN call at runtime.
- Tool artwork is inline **SVG line-art** (in `index.html`'s `<svg>` sprite), so there are
  no image files to manage and nothing to break. Drop in real photos when you have them.

## Palette
| Token | Hex | Use |
|------|------|-----|
| Charcoal-brown | `#3D362A` | primary background |
| Leather brown | `#64452E` | panels / wood-and-leather tones |
| Bone | `#DCDBDB` | text / light surfaces |
| Bronze | `#A28658` | accents, buttons, headings, firelight glow |

## Preview locally
```bash
node server.js        # serves this folder at http://127.0.0.1:8123
```
(Any static server works — e.g. `npx serve`.)

## Files
```
index.html      markup + inline SVG tool sprite
styles.css      all styling (design tokens at the top)
script.js       nav, scroll-reveal, gallery filter + lightbox, form validation
fonts.css       @font-face for the self-hosted fonts
fonts/          woff2 files (only the latin subset is downloaded by visitors)
og-image.svg    social share card
404.html        themed not-found page (used by GitHub Pages)
make-fonts.js   one-off helper that generated fonts.css + fonts/ (kept for reference)
server.js       tiny static server for local preview
```

## Renaming
Search-and-replace **"Blackoak Forge"** (and the wordmark/`<title>`) across `index.html`,
`og-image.svg`, and `README.md`. The anvil mark is inline SVG in `index.html` (and reused
in the footer/about) — swap the `<svg>` group if you have a real logo.

## Make the commission form live
The form currently validates input, shows a success state, and opens a `mailto:` as a
fallback — **nothing is actually submitted to a server.** To receive submissions, point it
at a form backend:

1. Create a form on a service like [Formspree](https://formspree.io) (or your own endpoint).
2. In `index.html`, set `<form id="commissionForm" action="https://…" method="POST">`.
3. In `script.js`, replace the demo success/`mailto` block with a `fetch(form.action, …)`.

Also replace the placeholder address `forge@blackoakforge.example` everywhere.

## Deploy (GitHub Pages)
This is a root-level static site, so Pages can serve it straight from the default branch:
```bash
git init && git add -A && git commit -m "Blackoak Forge site"
gh repo create blackoak-forge --public --source=. --push
gh api -X POST repos/<owner>/blackoak-forge/pages -f 'source[branch]=main' -f 'source[path]=/'
```
The site publishes at `https://<owner>.github.io/blackoak-forge/`.
