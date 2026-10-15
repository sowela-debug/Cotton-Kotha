# CottonKotha Landing Page

A premium, mobile-friendly storefront landing page for CottonKotha, built with plain HTML, CSS, and JavaScript for static hosting.

## Project structure

- `index.html` — page structure and SEO metadata
- `style.css` — visual design, responsive layout, and cart/modal styling
- `script.js` — product catalog, cart logic, sort/filter/search, and WhatsApp order flow
- `assets/` — local brand and product placeholders
- `robots.txt` — crawler instructions for static hosting
- `sitemap.xml` — sitemap placeholder for deployment

## Run locally

Because this is a static site, you can open `index.html` directly in the browser or serve it locally with any basic web server.

Example with Python:

```bash
cd "d:\Slow Learner\Cotton Kotha FB Page\Website files\edit with vscode"
python -m http.server 8000
```

Then open `http://localhost:8000` in a browser.

## Replace brand assets

- Logo: change `assets/logo.png`
- Hero image: replace `assets/hero-models.png`
- Product images: edit files in `assets/products/`
- Icons: update the SVGs in `assets/icons/`

## Update products

Edit the `products` array in `script.js`.

Each product item includes:

- `id`
- `name`
- `category`
- `price`
- `description`
- `image`
- `sizes`
- `colors`
- `badge`

The landing page automatically reflects your catalog changes in the product grid, filters, and cart.

## WhatsApp configuration

Open `script.js` and update:

```js
const STORE_CONFIG = {
  brandName: "CottonKotha",
  currency: "BDT",
  whatsappNumber: "REPLACE_WITH_BUSINESS_NUMBER",
  deliveryCharge: 0
};
```

- Replace the placeholder number with the real business WhatsApp number.
- Set a delivery charge if the business has a confirmed rate.
- Keep `0` when the delivery fee is not yet finalized.

## Update brand colors

Edit the CSS variables in `style.css`:

```css
:root {
  --teal-900: #175058;
  --forest-900: #163d36;
  --ivory-100: #f4efe5;
  --gold-500: #c6a56b;
}
```

## Contact and policy placeholders

The footer contains editable placeholders for:

- WhatsApp number
- Facebook page
- Instagram handle
- Privacy Policy
- Return and Exchange policy

Replace those placeholder links before launch.

## GitHub Pages deployment

1. Push this folder to a GitHub repository.
2. In GitHub, open the repository.
3. Go to Settings → Pages.
4. Select the branch that contains the site, usually `main`.
5. Ensure the root folder is used for GitHub Pages hosting.
6. Save the settings and wait for the deployment to finish.

## Features that need backend/external services

These are intentionally left as front-end placeholders:

- real payment processing
- live inventory tracking
- customer accounts
- email marketing tools
- real analytics configuration
- verified business policies

## LocalStorage note

The cart is stored in browser LocalStorage for demo purposes. It is not secure order storage and is not suitable for handling sensitive customer information.

## Pre-launch checklist

Before publishing to production, confirm the following:

- Replace placeholder WhatsApp number
- Replace demo product data with real inventory information
- Confirm delivery charges and policies
- Upload final brand photography and real logo files
- Add verified contact details and social links
- Review legal, privacy, and refund requirements
- test the site in desktop and mobile browsers
- ensure all links and CTAs work properly

## Search visibility note

Search ranking depends on content quality, live business information, domain authority, backlinks, competition, and indexing. Metadata alone does not guarantee ranking.

## Limitations

- This is a static storefront and not a complete e-commerce backend.
- WhatsApp is used as an inquiry and order handoff tool, not as a payment system.
- Customer reviews, ratings, and claims are intentionally placeholder-based until verified.
