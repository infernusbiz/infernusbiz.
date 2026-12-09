# INFERNUS_BIZ website

A fast, static website (HTML, CSS and a little JavaScript). No build step and no database.

## Put it online with GitHub Pages (free, HTTPS included)

1. Create a new repository on GitHub, for example `infernus-biz`.
2. Upload everything in this folder to the repository (keep the folder structure).
3. Open **Settings > Pages**, choose **Deploy from a branch**, pick `main` and `/ (root)`, then save.
4. After a minute your site is live at `https://YOUR-USERNAME.github.io/infernus-biz/`.
5. Optional: add your own domain in **Settings > Pages > Custom domain**, and tick **Enforce HTTPS**.

To preview on your computer, open a terminal in this folder and run `python3 -m http.server 8000`, then visit `http://localhost:8000`.

## Turn on the contact form

Until you do this, the form still works: it prepares the message and shows one-tap **Send by email** and **Send on WhatsApp** buttons.

1. Create a free form at https://formspree.io and copy its address (it looks like `https://formspree.io/f/abcdwxyz`).
2. Open `js/main.js` and paste it into `FORM_ENDPOINT` near the top.
3. In Formspree, switch on reCAPTCHA for extra spam protection. The form already has a hidden spam trap field.

The security policy in `index.html` only allows form submissions to `formspree.io`. If you use another service, add its address to `connect-src` and `form-action` in the `Content-Security-Policy` line.

## Add or change portfolio work

Everything in the portfolio comes from `js/works.js`. Each section has a list of `items`.

1. Put the full-size image in `assets/img/` and a small preview (about 640 px wide) in `assets/img/t/`. Use `.webp` files. For a video, put the `.mp4` in `assets/vid/` and a preview frame in `assets/vid/p/`.
2. Add an entry to the right section in `js/works.js`:

```js
{ "type": "image", "src": "assets/img/fur-8.webp", "thumb": "assets/img/t/fur-8.webp",
  "w": 1800, "h": 1012, "title": "My new avatar", "note": "Short caption" }
```

For a video use `"type": "video"` and add `"dur": 30` (length in seconds).

To add a whole new section (for example Smash Bros. Brawl), copy an existing block in `js/works.js` and give it a new `id`, `title` and `blurb`. In `js/main.js`, add its `id` to `SERVICE_FOR` so the "Commission this" button preselects the right service. Set `"gated": true` to put a section behind the 18+ confirmation.

## Add client reviews

Add real reviews, with permission, to `window.SITE_REVIEWS` at the bottom of `js/works.js`:

```js
{ "quote": "Exactly what I asked for.", "name": "Client name", "project": "Furry avatar", "avatar": "assets/img/client.webp" }
```

## Good to know

- **18+ section:** the confirmation is a prompt, not real age verification. It keeps adult work off the public pages until a visitor opts in.
- **Payments:** the site lists your accepted methods and never handles money or card details. Share payment details only from your official email or Discord.
- **Legal text:** the Privacy Policy and Terms in `index.html` are general starter text. Have them checked for your situation before launch.
- **Fan-made work:** the footer says the studio is not affiliated with game publishers or character owners. Keep that notice, especially if you sell fan-made mods.
- **Keep it light:** keep photos under about 300 KB and videos under about 8 MB so the site stays fast.
