# Rasheed Tapales — Portfolio

A personal portfolio built with Vite, TypeScript, and CSS. The animated binary background uses Canvas; the project carousel is manual and supports buttons, keyboard arrows, and swipe.

## Run locally

```bash
npm install
npm run dev
```

`npm run build` type-checks and builds the static site into `dist/`.

## Content

- Identity, sidebar, and page copy: `src/render.ts`
- Browser interactions: `src/main.ts`
- Projects and tools: `src/data.ts`
- Layout and visual style: `src/style.css`
- Background motion: `src/motion.ts`

The sidebar uses Rasheed’s portrait and links to his Facebook profile. Project previews are coded illustrations, not screenshots of released apps. The NC II qualification title is pending confirmation; CCNA is shown only as a planned goal.

## SEO and publishing

Vite renders the shared `src/render.ts` template into the initial HTML at build
time through `vite.config.ts`. The browser enhances that same content with
navigation, theme controls, and animations. Without JavaScript, the profile and
sections remain readable, and section links work as anchors.

`index.html` includes the canonical URL, social metadata, and Person/ProfilePage
structured data. `public/robots.txt` and `public/sitemap.xml` are copied into
`dist/`. The sitemap lists the homepage because the hash-based sections are part
of that page, rather than independent indexable URLs.

Run `npm test` to build and check the generated SEO output alongside the existing
tests. Publish the **complete contents of `dist/`**, including its assets and
crawler files.

In Cloudflare, configure redirects from HTTP and `www.rasheedtapales.com` to
`https://rasheedtapales.com`, preserving paths and query strings. A canonical
tag does not fix the current `www` server error. Verify that the live
`/robots.txt` retains the sitemap directive if Cloudflare adds managed content.

After publishing, verify the domain in Google Search Console, inspect the
homepage, request indexing, and submit `https://rasheedtapales.com/sitemap.xml`.
Google and Brave maintain different indexes; Google submission does not submit
the site to Brave. Link to the canonical website from your public profiles.
These changes improve crawlability but do not guarantee a search ranking.
