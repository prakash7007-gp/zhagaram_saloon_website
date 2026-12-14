# Zhagaram Beauty Salon

A premium, production-ready single-page website for **Zhagaram Beauty Salon** — a women’s hair, skin and bridal atelier in Chennai. Built with React, Vite, Bootstrap 5, Framer Motion and React Router.

The design is black, gold and champagne: editorial photography, elegant serif headings, quiet animation and a personal WhatsApp-based booking flow.

---

## Quick start

```bash
npm install
npm run dev
```

Open the local URL printed by Vite (usually `http://localhost:5173`).

```bash
npm run build     # production build into dist/
npm run preview   # preview the production build locally
```

Requires **Node.js 18+**.

---

## What is included

- **8 pages** — Home, About, Services, Bridal Studio, Gallery, Pricing, Contact, Book Appointment, plus a styled 404.
- **Home sections** — sticky navigation, full-screen hero, welcome, 16 beauty services, hair and skincare features, bridal feature, before/after gallery, specialists, pricing packages, testimonials, Instagram gallery, booking CTA and FAQ.
- **WhatsApp booking** — the appointment form validates details and opens WhatsApp with a pre-filled message. No backend or third-party form service required.
- **Gallery** — filterable grid with a keyboard-accessible lightbox.
- **Before/after slider** — draggable comparison with keyboard support.
- **Motion** — page transitions, scroll reveals, card and gallery animation, and a preloader, all disabled or reduced under `prefers-reduced-motion`.
- **SEO** — per-page titles, descriptions, canonical URLs, Open Graph/Twitter tags, structured data, `robots.txt` and `sitemap.xml`.
- **Responsive** — full-screen mobile menu, fluid grids and breakpoints from 320 px upward.

---

## Project structure

```
myweb/
├─ public/
│  ├─ _redirects            # SPA fallback for Netlify
│  ├─ favicon.svg
│  ├─ robots.txt
│  └─ sitemap.xml
├─ src/
│  ├─ assets/images.js      # all remote image URLs
│  ├─ components/           # shared UI and page sections
│  ├─ config/site.js        # brand, contact, social, hours, WhatsApp
│  ├─ context/BootContext.jsx
│  ├─ data/
│  │  ├─ services.js        # 16 services and categories
│  │  ├─ pricing.js         # salon and bridal packages
│  │  ├─ gallery.js         # gallery, transformations, Instagram
│  │  ├─ team.js            # role-based specialist profiles
│  │  └─ faqs.js            # general, bridal and pricing FAQs
│  ├─ pages/                # one file per route
│  ├─ styles/
│  │  ├─ global.css         # tokens, typography, buttons, shared sections
│  │  ├─ navbar.css
│  │  ├─ home.css
│  │  ├─ services.css
│  │  └─ responsive.css
│  ├─ App.jsx
│  └─ main.jsx
├─ index.html
├─ package.json
└─ vite.config.js
```

---

## Before launch: replace the sample details

The site is intentionally complete but **the contact details, domain and prices are placeholders**. Replace them before going live.

### 1. Contact, social and domain

Edit **`src/config/site.js`**:

```js
phone: '+91 98765 43210',
phoneHref: '+919876543210',
whatsappNumber: '919876543210', // international format, digits only
email: 'hello@zhagaramsalon.com',
address: { ... },
hours: [ ... ],
social: {
  instagram: 'https://www.instagram.com/your-handle/',
  facebook: 'https://www.facebook.com/your-page/',
  pinterest: 'https://www.pinterest.com/your-profile/',
},
url: 'https://www.your-domain.com',
```

Then update the same domain in:

- `index.html` — canonical link, Open Graph URL and image
- `public/robots.txt` — sitemap URL
- `public/sitemap.xml` — all page URLs
- `src/components/Seo.jsx` — default social preview image, if you have a branded one

### 2. Pricing

Edit **`src/data/pricing.js`** for salon and bridal packages, and **`src/data/services.js`** for individual service “from” prices and durations. Package CTAs link to `/appointment?package=…`; service cards link to `/appointment?service=…`.

### 3. Photography

All images are remote Unsplash URLs in **`src/assets/images.js`**. Replace them with the salon’s own photography for an original portfolio.

The before/after section uses illustrative stock images and is labelled as such on the page. **Do not present them as real client transformations.** Replace with real, consented photographs and update the captions in `src/data/gallery.js`.

### 4. Testimonials

`site.testimonials` is intentionally empty. The homepage shows an elegant branded empty state rather than invented reviews. Add only real, consented client quotes:

```js
testimonials: [
  { quote: '…', name: '…', service: '…' },
],
```

### 5. Team

`src/data/team.js` uses role-based profiles without invented staff names. Add real names, photographs and specialities when available.

---

## WhatsApp booking

The booking and contact forms do **not** send messages from the server. On submit they:

1. Validate the fields in the browser.
2. Build a readable message.
3. Open `https://wa.me/<number>?text=<message>` in a new tab.

The visitor still presses **Send** in WhatsApp. Nothing is reserved until the salon replies.

To change the receiving number, edit `whatsappNumber` in `src/config/site.js`. Use the full international format without `+`, spaces or dashes.

The floating WhatsApp button and every “WhatsApp” link use the same configuration.

---

## SEO and metadata

- Each page sets its own title, description and canonical URL through `src/components/Seo.jsx`.
- `src/components/StructuredData.jsx` adds `BeautySalon` JSON-LD using `src/config/site.js`.
- Update the placeholder domain in `index.html`, `robots.txt` and `sitemap.xml` before submitting the sitemap to Google Search Console.
- For rich local results, keep the address, phone and opening hours in `site.js` accurate and consistent with the Google Business Profile.

---

## Deployment

The build output is a static site in `dist/`. Deploy it to Netlify, Vercel, Cloudflare Pages, GitHub Pages, or any static host.

Because this is a client-side SPA, the host must rewrite unknown paths to `index.html`, otherwise refreshing `/services` will 404.

**Netlify** — `public/_redirects` is already included:

```
/*    /index.html   200
```

**Vercel** — add `vercel.json`:

```json
{
  "rewrites": [{ "source": "/(.*)", "destination": "/index.html" }]
}
```

**Apache** — add to `.htaccess`:

```apache
RewriteEngine On
RewriteCond %{REQUEST_FILENAME} !-f
RewriteCond %{REQUEST_FILENAME} !-d
RewriteRule . /index.html [L]
```

**Nginx**:

```nginx
location / {
  try_files $uri $uri/ /index.html;
}
```

Set long cache headers for hashed files in `dist/assets/` and no-cache for `index.html`.

---

## Build note (Windows Application Control)

This project aliases Rollup to its WebAssembly build in `package.json`:

```json
"rollup": "npm:@rollup/wasm-node@^4.71.0"
```

This was needed because a Windows Application Control policy blocked Rollup’s native `.node` binary on the original build machine. It works on all platforms, but is slower than the native build.

If your environment allows native binaries, you can restore the standard package:

```bash
npm uninstall rollup
npm install --save-dev rollup
```

If `npm run build` reports `ERR_DLOPEN_FAILED` or “Application Control policy has blocked this file”, keep the WebAssembly alias.

---

## Accessibility and performance

- Skip-to-content link, visible focus styles and semantic landmarks.
- Keyboard support for the mobile menu, gallery lightbox and before/after slider.
- `prefers-reduced-motion` disables the preloader delay and large motion.
- Images are lazy-loaded below the fold; hero images are preloaded.
- Fonts use `display=swap` with preconnect hints.

For best results, self-host fonts and replace remote stock photos with compressed, correctly sized salon photography.

---

## Credits

- Photography: [Unsplash](https://unsplash.com) contributors, loaded via the Unsplash CDN.
- Typefaces: Cormorant Garamond and Jost, served by Google Fonts.
- Icons: [Lucide](https://lucide.dev).
- Animation: [Framer Motion](https://www.framer.com/motion/).
- Framework: [React](https://react.dev) + [Vite](https://vite.dev), with [Bootstrap 5](https://getbootstrap.com) for base layout utilities.

All brand copy, layout and design were written for this project.
#   z h a g a r a m _ s a l o o n _ w e b s i t e  
 "# zhagaram_saloon_website" 
"# zhagaram_saloon_website" 
"# zhagaram_saloon_website" 
