# kafeteer.github.io

Landing page and privacy policies for the iOS apps of
[Oscar De Moya](https://apps.apple.com/developer/oscar-de-moya/id1236595635).

Static, no build step. Palette and typography derived from the
[Billpad](https://billpad.framer.website) site: Inter / Inter Tight, cream `#FFFEFA`,
ink `#302D3E`, accent `#0099FF`. Auto light/dark via `prefers-color-scheme`.

## Structure

```
index.html                  app list
<app>/privacy.html          privacy policy per app
zaimu/index.html            Zaimu page, doubles as its App Store Support URL
powerups/index.html         Power Ups page, doubles as its App Store Support URL
assets/style.css            styles shared by the app list and privacy pages
assets/zaimu.css            the Zaimu landing page (self-contained, warm Zaimu palette)
assets/powerups.css         the Power Ups landing page (self-contained, the app's colors)
assets/zaimu.js             Zaimu and Power Ups pages: sticky nav state and reveal-on-scroll
assets/zaimu/*              Zaimu screenshots (web JPEGs), logo mark and social image
assets/powerups/*           Power Ups screenshots (names only, no Nintendo artwork) and social image
assets/icons/*.png          App Store artwork, 256px
assets/fonts/*.woff2        self-hosted Inter + Inter Tight, and Nunito for Power Ups (latin subsets)
.nojekyll                   skip Jekyll processing
```

Apps: `billpad`, `expensepad`, `shoppad`, `incomepad`, `paletteer`, `zaimu`, `powerups`.

## Support URL

Zaimu's App Store Support URL:

```
https://kafeteer.com/zaimu/
```

Zaimu App Store listing: https://apps.apple.com/app/id6783542375

Power Ups' App Store Support URL:

```
https://kafeteer.com/powerups/
```

Its buttons say "Coming soon to the App Store" and are not links. A comment at the top of
`powerups/index.html` says how to turn them into download links.

## Privacy policy URLs

Point each App Store listing's Privacy Policy field at:

```
https://kafeteer.github.io/billpad/privacy.html
https://kafeteer.github.io/expensepad/privacy.html
https://kafeteer.github.io/shoppad/privacy.html
https://kafeteer.github.io/incomepad/privacy.html
https://kafeteer.github.io/paletteer/privacy.html
https://kafeteer.com/zaimu/privacy
https://kafeteer.com/powerups/privacy
```

Policy text was copied from the previous WordPress and Framer pages. Billpad uses the
Framer version (May 7, 2025), not the older WordPress one (May 11, 2023). See the note
below.

> **Billpad had two conflicting policies.** The WordPress page was a generic template
> claiming collection of usage data, IP addresses and device identifiers, plus sharing with
> service providers, affiliates and business partners. That contradicts both the Framer page
> and the App Store privacy declaration ("no data collected"). The Framer wording is the one
> reproduced here. Retire the WordPress page so the two can't diverge again.

## Cache busting

GitHub Pages lets browsers cache files for 10 minutes, so every page links its CSS and JS with a
`?v=YYYYMMDD` query. After changing anything in `assets/`, bump that value on every page,
or a visitor can get the new HTML with the old stylesheet.

## Local preview

```sh
python3 -m http.server 8000
```

## Deploy

Push to `main`; Pages serves from the repository root.
