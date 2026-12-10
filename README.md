# Mycolecular LLC website

Plain HTML and CSS, no build step. Works on GitHub Pages as is.

## Files
- `index.html` – all page content
- `styles.css` – all styling

## Editing
- Every yellow highlighted bit on the page is a placeholder. In `index.html`, search for `class="ph"` to find them. When you fill one in, remove the `<span class="ph">` wrapper.
- Products are the cards (`<li class="card">`) inside `<ul class="cards">`. To add one: copy a card, change the name, Latin name and grade badges, and add a matching checkbox in the form. The card's Details button opens the popup for its `data-sp` key in `species.js`.

## Turn on the inquiry form (Formspree, free tier)
1. Sign up at https://formspree.io and create a new form with the email you want inquiries sent to.
2. Copy the form ID (the part after `/f/` in the endpoint).
3. In `index.html`, replace `YOUR_FORM_ID` with it.

## Publish on GitHub Pages
1. Create a repository and upload `index.html`, `styles.css` and this README to its root.
2. Repository Settings > Pages > Source: "Deploy from a branch", branch `main`, folder `/ (root)`.
3. The site appears at `https://<username>.github.io/<repo>/` after a minute or two.
4. Custom domain (optional): enter it under Settings > Pages > Custom domain, then add the DNS records GitHub shows you at your domain registrar.

## Domain
Live at mycolecular.com. The `CNAME` file in the repo root holds the domain; DNS is on Cloudflare (four GitHub Pages A records for the apex, `www` CNAME to `jakeanimals123.github.io`, DNS only).
