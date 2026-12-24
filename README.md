# Kanari Prive — Website (v1 for review)

A static, mobile-first marketing and lead-generation website for Kanari Prive:
luxury weddings, private parties and corporate events in Bali and beyond.

**Preview:** open `index.html` in a browser (double-click works — no server or build step needed).

## What's included

- `index.html` — single long-scroll landing page
- `assets/css/styles.css` — all styling (mobile-first, iPhone safe-area aware)
- `assets/js/main.js` — menu, gallery lightbox, filters, scroll reveal, demo form
- `assets/images/` — optimised WebP photos (full size + `thumbs/` for the gallery grid) and processed transparent logos
- Logo processed from `../logo/Kanari_prive_logo.jpeg`: white background removed, trimmed; a light version is used in the dark footer/lightbox-free contexts

## Design direction

- **Ivory Atelier with a cinematic twist** — ivory/cream base, ink type, brand rose accent (taken from the logo), deep plum interlude and footer.
- Type: Cormorant Garamond (display serif with italic accents) + Jost (sans, letter-spaced uppercase labels).
- Sections: Hero → Philosophy → Signature Experiences → Pre-Wedding Films → Signature Packages → Selected Celebrations (filterable gallery + lightbox) → After Dark interlude → The Kanari Standard → Destinations → The Atelier → Private Consultation → Footer.
- Copy and positioning adapted from the earlier Stitch concept ("Kanari Atelier"), reframed around the real service lines: Luxury Weddings, Private Parties, Corporate Events, and Pre-Wedding Films / "kind of movie" output.

## Placeholders to replace before going live

Search `index.html` for `PLACEHOLDER` and `placeholder`:

| Item | Current placeholder | Where |
|---|---|---|
| WhatsApp number | `+62 812 3456 7890` / `wa.me/6281234567890` | menu, consultation, footer, floating button |
| Email | `hello@kanariprive.com` | menu, consultation, footer |
| Instagram | `@kanariprive` / `instagram.com/kanariprive` | consultation, footer |
| Founder name & bio | `[Founder Name]` + one-line bio | The Atelier section |
| Founder portrait | "KP / Founder portrait to be added" gradient panel | The Atelier section |
| Testimonial | one placeholder quote, attributed "Private clients · Bali (placeholder testimonial)" | The Atelier section |
| Packages | three working-proposal tiers: The Intimate / The Signature / The Grand — names, guest limits, inclusions and "Investment on request" pricing need your final package details | Packages section (`PLACEHOLDER` comment in HTML) |
| Pre-Wedding Film | copy and inclusions are proposals; the film image is a still placeholder — add real showreel/video when available | Pre-Wedding Films section |
| Privacy Policy / Terms links | `#` | footer |
| Social meta image / canonical | relative `og:image`, no canonical | `<head>` |

Also note: the privacy sentence on the form ("We never share your details.") is placeholder legal copy — have the real privacy policy wording checked.

## Form & WhatsApp

- The consultation form currently shows a demo success state only (see the `shortcut:` comment in `assets/js/main.js`).
  To go live, point the form at a form service or CRM — e.g. Formspree or Web3Forms — and replace the demo handler with a real POST, or remove `novalidate` and set `action`/`method`.
- WhatsApp buttons link to `https://wa.me/<number>?text=...`; update the number in all four places.

## Notes

- All 15 photos are the client's own events, compressed to WebP (gallery thumbnails ≈ 560px; full images for the lightbox).
- Hero image is preloaded with `fetchpriority="high"`; below-the-fold images are lazy-loaded with explicit dimensions.
- Dialogs use native `<dialog>` (focus trapping, Esc/back gesture); click-outside dismissal uses `closedby="any"` with a small fallback for Safari.
- Reduced-motion preferences are respected.
- No analytics, no cookies, no external dependencies beyond Google Fonts.

## Deploying

Upload the contents of this `site/` folder to any static host (Netlify, Vercel, Cloudflare Pages, cPanel, etc.). The page is entirely static.
