# woozenlab Shopify apps — marketing site

Static landing site for the first Shopify app (Free Shipping Bar & Shipping Estimate), deployed to Cloudflare Pages on the subdomain `app.woozenlab.com`.

## Stack
- Plain HTML + CSS + JS, no build step, no framework.
- Pages root = this folder (`./`).
- Custom domain: `app.woozenlab.com` (Pages custom domain + CNAME in Cloudflare DNS, zone `woozenlab.com`).

## Local preview
Open `index.html` directly, or serve the folder:
```
python3 -m http.server 8090
```

## Deploy
Two supported routes:

1. **Git integration (recommended):** in Cloudflare Pages, connect the GitHub repo `blithe8787/shopify-apps-site`; build command = none, output directory = `/`. Pushes to `main` deploy automatically.
2. **Wrangler Action:** the workflow `.github/workflows/deploy.yml` deploys on push to `main`. Requires repo secrets `CF_API_TOKEN` and `CF_ACCOUNT_ID`.

## Files
- `index.html` — landing page (features, how it works, pricing, FAQ)
- `free-shipping-bar.html` — keyword landing: free shipping bar
- `free-shipping-threshold.html` — keyword landing: threshold settings
- `cart-progress-bar.html` — keyword landing: cart progress bar
- `shipping-estimate.html` — keyword landing: shipping estimate
- `upsell-progress-bar.html` — keyword landing: add-on progress bar
- `changelog.html` — release notes
- `privacy.html` / `terms.html` — legal
- `assets/` — CSS, JS, SVG icons
- `robots.txt`, `sitemap.xml`, `llms.txt` — discovery

> Note: the five keyword landing pages and `changelog.html` are authored locally; deploy happens on push to `main`.

## Brand
Developer: woozenlab (blithe), Suzhou, Jiangsu, China · contact service@woozenlab.com
