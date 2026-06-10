# grace-kang.com

A playful, single-page link-in-bio site. Plain static HTML/CSS/JS — no build step, no dependencies.

## Preview locally

Any static server works. From this folder:

```bash
python3 -m http.server 8000
```

Then open http://localhost:8000.

## What to edit

Everything is marked with `EDIT ME` comments. Quick map:

| Want to change… | Where |
| --- | --- |
| Name, tagline, bio | `index.html` → `.hero` |
| Profile photo | drop a file in `assets/`, set `<img src>` in `.hero` (square image, ~400px) |
| Social links | `index.html` → `.links` (set each `href`; delete rows you don't use) |
| Apps | `index.html` → `.apps` (duplicate an `<article class="app">` per app) |
| Colors / fonts | `styles.css` → `:root` variables at the top |
| Social icons | `script.js` → `ICONS` object |

Links left as `href="#"` are auto-hidden, so placeholders won't show on the live page.

## Deploy + point grace-kang.com at it

Pick one (all free):

- **Vercel** — `npm i -g vercel && vercel`, then add `grace-kang.com` under Project → Settings → Domains and follow the DNS instructions.
- **Netlify** — drag this folder onto app.netlify.com, then Domain settings → add custom domain.
- **Cloudflare Pages** — connect a repo or upload, then add the custom domain (DNS is automatic if your domain is on Cloudflare).
- **GitHub Pages** — push to a repo, enable Pages, add a `CNAME` file containing `grace-kang.com`.

DNS: add an `A`/`ALIAS`/`CNAME` record per your host's instructions at your domain registrar.
