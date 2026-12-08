# MedCCO — nouveau site

Static site (HTML, CSS and a little JS). No build step is needed.

## Languages
French is the default, at the site root. The English version is in `en/`, with the same file names. Every page has a "English" / "Français" link that opens the same page in the other language.

## Pages
- `index.html` — home
- `services.html` — paid courses, registration form, community services
- `evenements.html` — community events (no dates, since they recur)
- `accomplissements.html` — awards and funding
- `partenaires.html` — partners
- `equipe.html` — team (22 people, grouped)
- `contact.html` — contact details and form

## Preview on GitHub Pages
1. Create a repo (for example `medcco`) and upload every file in this folder.
2. Go to Settings → Pages → Deploy from branch → `main` / root.
3. The preview link is `https://<username>.github.io/medcco/`.

Every page has `<meta name="robots" content="noindex, nofollow">` so the preview stays out of Google. **Remove that line from all 14 pages (7 French + 7 English) at launch.**

## Launch on medcco.ca
1. Settings → Pages → Custom domain: `medcco.ca` (this creates a `CNAME` file).
2. At the domain's DNS provider:
   - A records for `@`: 185.199.108.153, 185.199.109.153, 185.199.110.153, 185.199.111.153
   - CNAME record for `www` pointing to `<username>.github.io`
3. Once the certificate is ready, turn on "Enforce HTTPS".
4. Cancel the Wix plan only after the new site is live.

## Before launch
- **Images**: the photos and logos are still loaded from the client's Wix (static.wixstatic.com). Get the original files, put them in `images/`, and replace the URLs. Otherwise they will disappear when the Wix account is closed.
- **Logo**: the header uses the official logo from the current site (hosted on Wix). If it doesn't load, a heart icon and "MedCCO" show instead. Move it to `images/` along with the other images.
- **Forms**: the forms open the visitor's email app with the message already filled in. To receive submissions directly, connect Formspree or Web3Forms (change the `<form>` action).
- **Testimonials**: the 3 testimonials from the old site were not carried over because they have no names. Add them once the client provides names or roles.
- **Bateau-Dragon**: no photo was available. The card shows a heart icon.
