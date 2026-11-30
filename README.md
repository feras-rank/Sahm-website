# Sahm Solutions website

Marketing site for [Sahm Solutions](https://sahmtech.sa), a technology consultancy in Riyadh.

A single static page plus a 404 page, built with [Astro](https://astro.build), TypeScript and plain CSS. There is no UI framework and no client-side JavaScript apart from the contact form.

## Run it

Requires Node.js 22.23.4 or newer (the minimum for this Astro version).

```sh
npm install
npm run dev        # local server at http://localhost:4321
```

## Build it

```sh
npm run build      # type-checks, then writes the static site to dist/
npm run preview    # serves dist/ locally to check the production build
```

`npm run check` runs the type check on its own.

## Deploy it

The site deploys to **GitHub Pages** through `.github/workflows/deploy.yml`. Every push to `main` builds and publishes it.

One-time setup:

1. In the repo, open **Settings → Pages → Build and deployment** and set **Source** to **GitHub Actions**.
2. Push to `main`, or run the "Deploy to GitHub Pages" workflow by hand from the **Actions** tab.
3. To use the real domain, enter `sahmtech.sa` under **Settings → Pages → Custom domain**, add the DNS records GitHub lists, then tick **Enforce HTTPS**.

Until a custom domain is set, the site is served from `https://feras-rank.github.io/Sahm-website/`. The workflow passes that sub-folder to the build, so the same code works at both addresses.

To set the form endpoint, add a repository **variable** named `PUBLIC_FORM_ENDPOINT` under **Settings → Secrets and variables → Actions → Variables**, then re-run the workflow.

Any other static host also works: build with `npm run build` on Node 22 and publish the `dist` folder.

If the domain changes, update `site` in `astro.config.mjs`, `meta.url` in `src/content/site.ts` and the sitemap line in `public/robots.txt`.

## Contact form

The form reads its endpoint from the environment variable `PUBLIC_FORM_ENDPOINT` **at build time**.

- **Variable set:** the form sends a JSON `POST` (`name`, `email`, `company`, `message`, `_subject`) to that URL with `Accept: application/json`, then shows a success or error message. This is the format [Formspree](https://formspree.io) accepts, for example `https://formspree.io/f/abcdwxyz`. Any service that takes the same request works.
- **Variable not set:** the form opens the visitor's email app with a message to `info@sahmtech.sa` already filled in.

For local development, copy `.env.example` to `.env` and set the value there. On the host, add it as an environment variable and rebuild. The endpoint URL ends up in the public page source, which is normal for this kind of service, so do not put anything secret in it. `.env` files are ignored by git.

The form also has a hidden honeypot field (`_gotcha`). Submissions that fill it in are dropped without being sent.

## Editing content

All copy and settings are in **`src/content/site.ts`**.

| To change | Do this |
| --- | --- |
| Any text | Edit `src/content/site.ts`. |
| About stats | Set `about.stats[].value` (for example `'12+'`). **The four values in the file now are placeholders, not real figures.** A stat with `value: null` is hidden, and the whole row is hidden while all four are `null`. |
| Social links | Set the URLs in `footer.follow.links` and delete `placeholder: true`. **The links in the file now are placeholders that point at each platform's home page.** Links with an empty `url` are hidden, and the "Follow" column is hidden while all are empty. |
| Partner logos | Add SVG, PNG, JPG, WebP or AVIF files to `src/assets/partners/`. They appear in file-name order, and the file name becomes the alt text (`acme-cloud.svg` reads as "Acme Cloud"). The Partners section is hidden while the folder has no images. |
| Logo | Replace `src/assets/logo.svg`. It is used in the header and footer, which both sit on the dark background, so the artwork needs to be light. The display height is `LOGO_HEIGHT` in `src/components/Logo.astro`. If the file is removed, a typeset wordmark is shown instead. |
| Share image | Replace `public/og.png` (1200 × 630). |
| Favicon | Replace `public/favicon.svg`. |

### Adding Arabic later

The copy is one object (`en`) in `src/content/site.ts`, and the layout uses logical CSS properties throughout, so it mirrors itself when the page direction is right-to-left. To add Arabic: copy the `en` object, translate it, set `lang: 'ar'` and `dir: 'rtl'`, add an Arabic font, and pass the chosen content object to the components from a new page such as `src/pages/ar/index.astro`.

## Project layout

```
public/               favicon, share image, robots.txt
src/
  assets/             logo.svg (when added) and partners/ logos
  components/         one component per page section
  content/site.ts     all copy and settings
  layouts/Base.astro  <head>, SEO tags, fonts, JSON-LD
  pages/              index.astro and 404.astro
  scripts/            contact form behaviour
  styles/global.css   design tokens and base styles
```

## Design rules worth keeping

- The accent colour is one variable, `--accent`, in `src/styles/global.css`.
- On light backgrounds the accent is never used for text. It is a fill with Ink text on top, or a colour on Ink.
- Corners are square (2px radius on form inputs only). No shadows, and no gradients apart from the hero grid lines.
- Fonts are self-hosted through Fontsource: Space Grotesk, Inter and JetBrains Mono.

## Before going live

- Replace the placeholder stats and social links in `src/content/site.ts` (search for `TODO`).
- Set `PUBLIC_FORM_ENDPOINT` on the host, or the form will open the visitor's email app instead of sending.

## Notes

- The year in the footer is set when the site is built, so rebuild in the new year to update it.
- The sitemap is generated at `/sitemap-index.xml` on every build.
