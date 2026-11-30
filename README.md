# Farrowline Plumbing — portfolio demo (Grok Sites)

Static, mobile-first sample website for **Farrowline Plumbing**, a *fictional* residential plumber in **Ashfen**, in the invented **Ashfen Vale**. Built as a portfolio demo for [Grok Sites](https://gs-groksites.pages.dev).

Plain HTML/CSS/JS. No build step. **Demo only** — every page is `noindex, nofollow`. A slim banner and footer line state that this is a demo and that the business is fictional.

Live: https://gs-demo-plumbing.pages.dev  
Cloudflare Pages project: `gs-demo-plumbing`  
GitHub: https://github.com/brandlancaster/groksites-client-demo-plumbing

## Pages

| File | Purpose |
| --- | --- |
| `index.html` | Home — click-to-call, emergency CTA (sample availability), services, process, area teaser, sample testimonial |
| `services.html` | Leaks, drains, water heaters, repipes, fixtures |
| `service-area.html` | Fictional town list and illustrated map placeholder |
| `financing.html` | Sample workmanship guarantee and sample payment patterns (no dollar amounts, no lender names) |
| `request.html` | Request-service form with an urgency selector (front-end confirmation only) |
| `about.html` | Company approach, sample license, yard address |
| `404.html` | Not-found page (Cloudflare Pages serves it automatically) |
| `styles.css` | Shared styles. Theme colors are CSS variables in `:root` |
| `script.js` | Mobile menu, urgency preselect, sample form, footer year |
| `favicon.svg`, `og-image.jpg` | Icon and 1200×630 social preview |
| `images/` | Generated sample photographs (optimized WebP). Source JPEGs live in `images/src/` and are not deployed |

Preview locally:

```bash
python3 -m http.server 8994
```

Then open http://127.0.0.1:8994/

## How to edit

**Colors and typography.** Change the CSS variables at the top of `styles.css` (`--ink`, `--bg`, `--teal`, `--coral`, and the font stacks `--font` / `--display`). The site uses Outfit and Source Sans 3 from Google Fonts, with system-ui fallbacks.

**Copy.** Edit the HTML files directly. Header, nav, and footer are repeated on every page — if you change a nav label, phone number, or email, update all seven HTML files.

**Request form.** `#service-form` is front-end only. In `script.js`, the submit handler prevents the default action and shows a sample confirmation. Nothing is sent. A `?urgency=emergency` (or `today`, `week`, `planned`) query string pre-selects the urgency radios. To wire the form later, replace that handler with a form service or backend.

**Sample content.** Testimonials are labeled “Sample testimonial.” The license number (`PL-0173`) is marked as a sample and is not a real credential. Hours, dispatch times, and emergency availability are examples only. Photographs are generated imagery for this demo, not a real job portfolio. Phone `(555) 555-0173`, email `hello@farrowline.example.com`, and the Yard Row address are placeholders.

**Photographs.** Replace files in `images/` with real, approved job photos (keep the same filenames, or update the `src` attributes). Keep images reasonably small; the current WebP files are resized for a fast static site. Originals can be stored in `images/src/` (gitignored).

**Map.** The service area page uses a stylized SVG placeholder, not a live map embed. Replace `.map-ph` with a real map only when a real address is approved.

## Fictional business details

- **Name:** Farrowline Plumbing
- **Location:** 14 Yard Row, Ashfen, Ashfen Vale (fictional)
- **Towns (all fictional):** Ashfen, Pewter Creek, Seldon Ridge, Graymere, East Calloway, Wrenholt, Oakfen Crossing, Fieldwick, Northmere
- **Phone:** (555) 555-0173
- **Email:** hello@farrowline.example.com
- **Palette:** cool white `#F3FAFB`, teal `#0C7F88`, deep teal-slate `#12343C`, coral `#DC4F35`

**Photographs on GitHub.** `images/*.webp` and `og-image.jpg` are committed in this repo and deployed to Cloudflare Pages.

## Deploy notes

This repo is static and can be published from the repo root (no output directory). Do not deploy `_preview/` or `images/src/`. A custom 404 should point at `404.html`.
