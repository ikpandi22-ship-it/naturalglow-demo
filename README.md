# NATURE GLOW — Botanical D2C Demo Storefront

A quiet-luxury, mobile-first D2C e-commerce demo website built for natural, herbal, and personal care brands, featuring direct **WhatsApp ordering** (`wa.me`) and a **5-minute rebranding architecture**.

> **Demo Notice:** All brand details, products, prices, and sample reviews are placeholder demo content.

---

## Tech Stack

- **React 18** + **Vite** (JavaScript)
- **Tailwind CSS** (powered by runtime CSS variables from `src/config/theme.js`)
- **Framer Motion** (scroll reveals, drawer/modal transitions, `prefers-reduced-motion` support)
- **Lucide React** (crisp line icons)
- **React Router v6** (SPA routing with `vercel.json` rewrites)

---

## Local Setup

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
npm run preview
```

---

## Rebrand for Any Client in 5 Minutes

All brand copy, colors, products, and image URLs are centralized outside of UI components:

1. **Brand Copy, WhatsApp & Social Links — `src/config/brand.js`**
   - Update `brandName`, `logoText`, `tagline`, `whatsappNumber` (digits only with country code, e.g. `919999999999`), `email`, `phone`, `address`, `instagramUrl`, `facebookUrl`, `currencySymbol`, `demoRibbon`, and section copy.
2. **Color Palette — `src/config/theme.js`**
   - Edit hex values in `theme.colors` (`cream`, `warmWhite`, `sage`, `softSage`, `forest`, `deepForest`, `gold`, `mutedInk`, `hairline`). `applyTheme()` automatically converts them to RGB CSS variables consumed by Tailwind.
3. **Catalog & Media — `src/data/*.json`**
   - `src/data/products.json` — product names, categories, prices, sizes, ratings, ingredients, usage instructions, and image URLs
   - `src/data/categories.json` — 4 category tiles and cover photos
   - `src/data/ingredients.json` — botanical ingredients strip
   - `src/data/reviews.json` — sample testimonials
   - `src/data/faqs.json` — FAQ accordion items
   - `src/data/media.json` — hero, about, and Instagram gallery photos
4. **SEO & Favicon**
   - Update `<title>`, `<meta>` Open Graph tags in `index.html`, and replace `public/favicon.svg`.

---

## Deploy to Vercel

`vercel.json` is already configured with SPA rewrites (`"source": "/(.*)" -> "/index.html"`).

1. Push this repository to GitHub / GitLab / Bitbucket.
2. Import the repository in [Vercel](https://vercel.com/new).
3. Keep the default **Vite** preset (`Build Command: npm run build`, `Output Directory: dist`).
4. Click **Deploy**.
