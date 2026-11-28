# Fun Photography World website

A static website (plain HTML, CSS and JavaScript). No build step: upload the folder to GitHub and turn on GitHub Pages.

## What's in the folder

```
index.html                 Home page (done)
portfolio.html             Portfolio: 5 category galleries (done)
services.html              Services, how booking works (done)
about.html                 About Funex (done; her story is a placeholder)
booking.html               Booking request form: email + WhatsApp (done)
contact.html               Contact details (done)
assets/
  css/styles.css           all styling, shared by every page
  js/site-data.js          EDIT ME: contact details, services, prices, reviews
  js/portfolio-data.js     list of portfolio photos (category + description)
  js/main.js               menu, photo viewer, WhatsApp links
  js/portfolio.js          Portfolio page filters and gallery layout
  js/booking.js            Booking form: checks, sends email, WhatsApp copy
  fonts/                   Bodoni Moda + Jost (free, self-hosted)
  img/brand/               logo, favicon
  img/hero/                home page main photo
  img/portfolio/<category>/   photos: name.webp (full size) + name-thumb.webp (grid)
  img/services/            prints & photobooks photo
```

## Common edits

| To change… | Open | Do this |
|---|---|---|
| Phone, WhatsApp, email, location | `assets/js/site-data.js` | Edit the values at the top. Every page updates. |
| Instagram / TikTok / Facebook | `assets/js/site-data.js` | Paste the profile link into `url`. While `url` is empty, the name shows as plain text. |
| A price | `assets/js/site-data.js` | Change `price: "Packages on request"` to e.g. `price: "From ₦85,000"` |
| A category's description on the Portfolio page | `assets/js/site-data.js` | Edit `intro` in `CATEGORIES` |
| Reviews | `assets/js/site-data.js` | Replace the placeholder text, then delete `placeholder: true` |
| Add a photo | `assets/img/portfolio/<category>/` + `portfolio-data.js` | Save two WebP files (1400px long side, and 720px wide `-thumb`), e.g. with squoosh.app, then copy a line in `portfolio-data.js` and change the names |

## Turn on booking emails (one time, 2 minutes)

1. Go to web3forms.com and create an access key using **itaiwo707@gmail.com**.
2. The key arrives in that inbox. Copy it.
3. Paste it into `bookingFormKey: ""` in `assets/js/site-data.js`, then push the change.

Until the key is added, the booking form still works: it opens WhatsApp with the client's details already written.

## Put it online with GitHub Pages

1. Create a new repository on GitHub and upload everything in this folder (keep the same structure).
2. Repository **Settings → Pages → Build and deployment**: Source = *Deploy from a branch*, Branch = `main`, folder = `/ (root)`. Save.
3. After a minute the site is live at `https://<your-username>.github.io/<repo-name>/`.
4. Custom domain: in the same Pages screen add the domain, then add the DNS records GitHub shows you at the domain registrar. Tick **Enforce HTTPS** once it's available.

## Before launch

- Paste the TikTok and Facebook profile links, and confirm the Instagram handle (in `site-data.js`).
- Add 3 real client reviews (with permission).
- Photographer's portrait and story for the About page.
- If she buys her own domain later, replace `https://funphotographyworld.github.io/` in the `<head>` of each page.
- Clients are featured in the photos (including children): make sure she has their permission to show them.
