# Anjana & Vishnu — Digital Invitation & RSVP (React)

A mobile-first wedding invitation in the style of a traditional Kerala Hindu wedding, built with React and Vite.
It opens on a temple gateway: a copper-tiled *padippura* roof with a brass *kalasam* above teak doors studded with brass.
Behind the doors are the invitation, the date with a *chuttuvilakku* (lamp row), the ceremonies, the gallery and the RSVP form.

```
index.html                    Vite entry (meta tags, fonts)
public/img/*.jpg              web-sized photos (originals stay in /photos)
src/data/wedding.js           ALL invitation text, dates, venues, photos  ← edit here
src/components/               Cover, Hero, Invitation, DateBand, Ceremonies,
                              Gallery (+ lightbox), RsvpForm, Footer, Ornaments
src/styles.css                palette & fonts at the top in :root
google-apps-script/Code.gs    Google Sheets RSVP collector
legacy-static/                the earlier plain-HTML version (safe to delete)
```

## Run locally

```bash
npm install
npm run dev        # http://localhost:5173 (Vite picks the next free port if taken)
npm run build      # production build → dist/
npm run preview    # serve the built dist/
```

The RSVP form runs in **preview mode** until an endpoint is configured. In preview mode it shows the thank-you message but saves nothing.

## Collecting RSVPs (Google Sheets, free)

1. Create a Google Sheet, for example "Anjana & Vishnu — RSVPs".
2. **Extensions → Apps Script**. Replace the contents with `google-apps-script/Code.gs` and save.
3. **Deploy → New deployment →** type **Web app**. Set Execute as: **Me** and Who has access: **Anyone**.
4. Authorise it and copy the **Web app URL** (it ends in `/exec`).
5. Copy `.env.example` to `.env` and set:
   ```
   VITE_RSVP_ENDPOINT=https://script.google.com/macros/s/XXXX/exec
   ```
6. Restart `npm run dev` (or rebuild) and submit a test RSVP. A row should appear in the **RSVPs** tab.

On Netlify or Vercel, add `VITE_RSVP_ENDPOINT` as an environment variable in the site settings instead of using `.env`.

## Hosting

Run `npm run build` and deploy the `dist/` folder to any static host: Netlify (drag and drop `dist/`), Vercel, Cloudflare Pages or GitHub Pages.
Asset paths are relative (`base: "./"`), so it also works from a sub-folder.

After hosting, update these lines in `index.html` so WhatsApp shows a photo preview:

```html
<meta property="og:image" content="https://YOUR-DOMAIN/img/garden.jpg" />
<meta property="og:url"   content="https://YOUR-DOMAIN/" />
```

Tip: the link `https://YOUR-DOMAIN/#rsvp` skips the temple doors and goes straight to the form.
