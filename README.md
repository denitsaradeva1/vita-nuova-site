# Real Estate Agency Website

Astro + Tailwind CSS starter for a real estate agency: homepage, filterable listings, property detail pages with gallery and map, About, Contact, Privacy and 404.

## Run it

Requires Node.js 18.20+ (20 or 22 recommended).

```bash
npm install
npm run dev        # http://localhost:4321
npm run build      # production build into dist/
npm run preview    # preview the production build
```

## Where to change things

| What | File |
|---|---|
| Agency name, phone, email, address, ЕИК | `src/config.ts` |
| Brand colours and fonts | `src/styles/global.css` (`@theme` block) |
| Listings (sample data) | `src/data/properties.ts` |
| Testimonials | `src/views/About.astro` |
| Page text (English + Bulgarian side by side) | `src/views/*.astro` |
| Shared labels (form, header, footer) | `src/i18n.ts` |
| Team | `src/config.ts` (`TEAM`) |
| News articles | `src/data/news.ts` |
| Catalogue of new builds (Каталог) | Sanity panel → "Каталог"; sample data in `src/data/buildings.ts` |
| Logo / favicon | `public/logo.png` (footer), `public/logo-mark-white.png` (header), `public/logo-mark.png` (browser tab) |

## Project structure

```
src/
├── config.ts                 # agency details (single source of truth)
├── data/properties.ts        # Property type + sample listings + helpers
├── layouts/Layout.astro      # <head>, SEO tags, header, footer, WhatsApp button
├── components/
│   ├── Header.astro          # sticky nav + mobile menu
│   ├── Footer.astro
│   ├── PropertyCard.astro
│   └── InquiryForm.astro     # Formspree form with GDPR consent
├── pages/
│   ├── index.astro           # hero + quick search + featured
│   ├── properties/index.astro   # all listings + client-side filters
│   ├── properties/[slug].astro  # detail page (one per property)
│   ├── about.astro
│   ├── contact.astro
│   ├── privacy.astro
│   └── 404.astro
└── styles/global.css
```

## Before going live

- [ ] Fill in `src/config.ts` with real details
- [ ] Create a free form on https://formspree.io and paste its ID into `formspreeId`
- [ ] Replace the placeholder photos (picsum.photos) with real property photos
- [ ] Set the real domain in `astro.config.mjs` (`site`)
- [ ] Have the privacy policy reviewed
- [ ] Update the office map location on the Contact page

## Next steps

1. **Sanity CMS**: replace `src/data/properties.ts` with data fetched from Sanity, so listings are managed from an admin panel. Add a Sanity webhook that triggers a Netlify/Vercel rebuild on every change.
2. **Languages**: Bulgarian is at `/`, English at `/en/`. Files in `src/pages/` and `src/pages/en/` are thin wrappers around the views in `src/views/`, so a new page needs a wrapper in both folders.
3. **Deploy**: push to GitHub, then import the repo in Netlify or Vercel, and connect the `.bg` domain.
4. **Extras**: sitemap (`@astrojs/sitemap`), analytics (Plausible), mortgage calculator.
