# LENS & LIGHT — Photography Portfolio

A bold, editorial dark-themed photography portfolio and shop. Ready to host on Cloudflare Pages in minutes.

---

## 🚀 Deploy to Cloudflare Pages

### Option A — GitHub + Cloudflare Pages (recommended)

1. **Push this folder to GitHub:**
   ```bash
   git init
   git add .
   git commit -m "initial portfolio"
   git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO.git
   git push -u origin main
   ```

2. **Connect to Cloudflare Pages:**
   - Go to [dash.cloudflare.com](https://dash.cloudflare.com) → **Pages** → **Create a project**
   - Click **Connect to Git** → select your repo
   - Build settings: leave blank (this is a static site — no build command needed)
   - Output directory: leave blank (or set to `/`)
   - Click **Save and Deploy** ✓

3. **Custom domain (optional):**
   - In Cloudflare Pages → your project → **Custom domains** → Add your domain

### Option B — Cloudflare Pages Direct Upload
- Go to **Cloudflare Pages** → **Upload assets**
- Drag and drop this folder

---

## 📁 File Structure

```
photo-portfolio/
├── index.html          ← main site (single-page)
├── css/
│   └── style.css       ← all styles
├── js/
│   └── main.js         ← all interactions
└── README.md
```

---

## 🎨 Customization Guide

### 1. Your Name & Branding
- In `index.html`: replace `[Your Name]` with your name (appears in title, footer, contact section)
- Replace `LENS & LIGHT` with your brand if desired

### 2. Add Real Photos
The portfolio and shop cards currently use CSS gradients as placeholders. To add your images:

**Portfolio cards** — in `js/main.js`, update `portfolioItems`:
```js
// Replace makeGradient() with your image path
// Change the card template from:
style="background: ${makeGradient(item.color, item.accent)}"
// To:
style="background-image: url('images/your-photo.jpg'); background-size: cover;"
```

**Or add an `images/` folder** and reference your photos:
```js
const portfolioItems = [
  { id: 1, title: 'Your Title', category: 'landscape', img: 'images/photo1.jpg', price: 280, edition: 'Ed. 1/25' },
  ...
];
```

### 3. Pricing & Editions
Edit the arrays in `js/main.js`:
- `portfolioItems` — gallery
- `shopItems` — shop (with sizes and sold-out flag)

### 4. Blog Posts
Edit the `blogPosts` array in `js/main.js`. Each post has a title, category, date, and excerpt. To link to real blog pages, update the `blog-read-more` anchor in `renderBlog()`.

### 5. Contact Form
The form currently shows a success animation. To wire up real email delivery:
- **Cloudflare Workers** (free) — catch form POSTs and forward via Email Workers
- **Formspree** — replace the form action: `<form action="https://formspree.io/f/YOUR_ID" method="POST">`
- **Netlify Forms** — if you switch hosting, just add `netlify` attribute to the form

### 6. Shop / Payments
The cart is a demo. To accept real payments:
- **Stripe Checkout** — simplest: redirect to a Stripe Payment Link per product
- **Gumroad** — host digital/print products there, link out from the shop cards
- **Printful + Shopify** — for drop-shipped prints

### 7. Colors
Edit CSS variables at the top of `css/style.css`:
```css
:root {
  --accent-1: #ff3d00;   /* fiery red — main CTA color */
  --accent-2: #00e5ff;   /* electric cyan */
  --accent-3: #ffe000;   /* vivid yellow */
  --accent-4: #c850c0;   /* violet */
}
```

### 8. Fonts
Currently using Google Fonts (Bebas Neue, Playfair Display, DM Mono). To change, update the `<link>` in `index.html` and the `--font-*` variables in CSS.

---

## 🌐 SEO Tips
Add inside `<head>` in `index.html`:
```html
<meta name="description" content="Fine art photography by [Your Name]. Prints, commissions, and editorial work." />
<meta property="og:title" content="[Your Name] — Photography Portfolio" />
<meta property="og:image" content="https://yourdomain.com/images/og-image.jpg" />
<link rel="canonical" href="https://yourdomain.com/" />
```

---

## 📄 _headers (Cloudflare Cache)
Create a `_headers` file in the root for performance:
```
/*
  Cache-Control: public, max-age=3600
/css/*
  Cache-Control: public, max-age=86400
/js/*
  Cache-Control: public, max-age=86400
/images/*
  Cache-Control: public, max-age=604800
```

---

Made with obsession. Go make something beautiful. 🖤
