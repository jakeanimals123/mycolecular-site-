# BrainFud LLC website

Plain HTML and CSS, no build step. Works on GitHub Pages as is.

## Files
- `index.html` – all page content
- `styles.css` – all styling

## Editing
- Every yellow highlighted bit on the page is a placeholder. In `index.html`, search for `class="ph"` to find them. When you fill one in, remove the `<span class="ph">` wrapper.
- Product categories are the `<li>` rows inside `<ul class="catalog">`. Copy one to add a category, delete one to remove it.

## Turn on the inquiry form (Formspree, free tier)
1. Sign up at https://formspree.io and create a new form with the email you want inquiries sent to.
2. Copy the form ID (the part after `/f/` in the endpoint).
3. In `index.html`, replace `YOUR_FORM_ID` with it.

## Publish on GitHub Pages
1. Create a repository and upload `index.html`, `styles.css` and this README to its root.
2. Repository Settings > Pages > Source: "Deploy from a branch", branch `main`, folder `/ (root)`.
3. The site appears at `https://<username>.github.io/<repo>/` after a minute or two.
4. Custom domain (optional): enter it under Settings > Pages > Custom domain, then add the DNS records GitHub shows you at your domain registrar.

## Planned domain: mycolecular.com
Once the domain is bought, add a file named `CNAME` to the repo root containing just `mycolecular.com`, set the same domain under Settings > Pages > Custom domain, and point the DNS at GitHub Pages (four A records for the apex and a CNAME for `www` to `<username>.github.io`, as GitHub's docs list). Don't add the CNAME file before you own the domain, or the github.io address will redirect to a dead site.
