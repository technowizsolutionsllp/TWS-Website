# SEO audit

Audit of https://technowizsolutions.com, run on 2026-12-06 against the live site. The fixes marked **Fixed in code** are in the working tree and take effect when deployed. Everything under **To fix** is still open.

## How it was tested

- Fetched `/`, `/about`, `/pinchpdf`, `/nodupe`, `/get-support`, `/terms`, `/legal`, `/privacy`, two unknown URLs and `/products/pinchpdf`, and read the raw HTML of each.
- Checked per page: status code, title and length, meta description and length, canonical, robots meta, Open Graph and Twitter tags, `lang`, viewport, H1 and H2 count, image alt text, JSON-LD types.
- Checked `robots.txt`, `sitemap.xml`, `favicon.ico`, `manifest.webmanifest`, `og.png`, and the redirects for `http://`, `www.` and a trailing slash.
- Re-ran the same checks against the local dev server after the fixes. `npx vitest run` passes (597 tests) and `tsc --noEmit` is clean.
- Not run: Lighthouse or PageSpeed (Google's PageSpeed API returned a daily-quota error), and Search Console (no access).

## What already passes

- All 8 public pages return 200 and are in the sitemap. `robots.txt` allows `/` and names the sitemap.
- Every page has a unique title and description, one H1, a self-referencing canonical, `lang` and a viewport tag.
- No image is missing alt text.
- Structured data is present and valid JSON: Organization, WebSite, ItemList and Service on the home page; SoftwareApplication on both product pages; AboutPage, ContactPage, CollectionPage and WebPage elsewhere.
- Unknown URLs return a real 404 with `noindex`. A trailing slash redirects permanently (308) to the clean URL.

## Fixed in code

| # | Problem | Change |
|---|---|---|
| 1 | `/legal` shared the home page's Open Graph title, description and URL. | Own `openGraph` and `twitter` in `app/legal/page.tsx`. |
| 2 | The product pages used an SVG as the link-preview image. Facebook, LinkedIn, X and WhatsApp do not render SVG. | New `socialImage` field on `Product` in `app/products/data.ts` (the PNG product icons), used for Open Graph, Twitter and the SoftwareApplication `image`. Both products changed together. |
| 3 | `og.png` was 1.27 MB, which makes some chat apps drop the preview. | Resized to 1200 px wide and palette-compressed: 478 KB, no visible change. |
| 4 | The About title read "About Technowiz Solutions \| Technowiz Solutions". | `title: { absolute: ... }` in `app/about/page.tsx`. |
| 5 | Every sitemap entry had `lastmod` set to the request time, so it was never true. | `lastModified` removed from `app/sitemap.ts`. |
| 6 | `/favicon.ico` returned 404, and browsers and crawlers request it by default. | Added `public/favicon.ico` (16, 32 and 48 px). |

## To fix

### Needs a change outside the code (Cloudflare)

1. **Redirect `http://` and `www.` to `https://technowizsolutions.com`.** Both currently return 200 with the full page, so one site is reachable at four addresses. The canonical tags limit the damage but do not remove it. In Cloudflare: turn on **Always Use HTTPS**, and add a **Redirect Rule** from `www.technowizsolutions.com/*` to `https://technowizsolutions.com/${1}` (301).
2. **Decide on the AI crawler block.** The live `robots.txt` carries a Cloudflare-managed block that disallows GPTBot, ClaudeBot, Google-Extended, CCBot, Amazonbot and others, with `Content-Signal: search=yes,ai-train=no`. Googlebot and Bingbot are allowed, so normal search is unaffected. If the goal is to appear in AI-generated answers, relax it under Cloudflare's **AI Crawl Control** / managed `robots.txt`. This is a policy choice, not a defect.

### Needs a decision

3. **Product rich results need a price.** Google's software-app rich result requires `offers.price`. The offer in `app/products/ProductMarketingPage.tsx` has none, because the products are paid after a free trial. Add the real license price and currency if rich results matter. Do not use `0`.
4. **Organization details.** The Organization JSON-LD has no `sameAs` (social or store profiles) or `contactPoint`. Add them from real profiles and the contact address in `app/company-data.ts`.

### Small, in the code

5. **`/products/[slug]` redirects with 307.** It should be permanent (308) so the old address is replaced in search results. Only matters if the address was ever public.
6. **Product titles are 62 and 63 characters.** Google cuts titles at roughly 60 characters, so the brand suffix may be truncated. Shortening `seoTitle` in `app/products/data.ts` avoids it.
7. **The 404 page inherits the home page's canonical and share tags.** It is `noindex`, so search is not affected. A 404-specific `metadata` would be cleaner.
8. **`og.png` is still above 300 KB.** WhatsApp is the strictest and can skip larger images. A 1200x630 crop under 300 KB would remove the risk.

### Checks nobody has run yet

9. **Search Console.** Confirm the property is verified, `sitemap.xml` is submitted, and all 8 pages show as indexed.
10. **Lighthouse or PageSpeed.** Run against `/`, `/pinchpdf` and `/nodupe` on mobile and desktop and record the scores here. The public PageSpeed API was out of quota on the audit day, so run Lighthouse from Chrome DevTools or try the API again.
11. **Deploy** the fixes above, then re-fetch the pages to confirm the live tags changed.

## Languages (added after the audit)

The site now has seven languages, see [TRANSLATIONS.md](TRANSLATIONS.md). For search this adds:

- `hreflang` for all seven languages plus `x-default` (English) on every translated page, in the page `<head>` and in `sitemap.xml`. The sitemap has 38 URLs: 5 pages x 7 languages, plus Terms, Privacy and Legal once each.
- A self-referencing canonical per language, so no translation is a duplicate of English.
- `<html lang>`, `og:locale` and `inLanguage` in the product schema per language.
- Terms, Privacy and Legal are English only, have no translated URL, and are not in the hreflang set.

Still to do: submit the new sitemap in Search Console, and after deploy check that Google shows no hreflang errors (Search Console, Settings, International targeting is retired, so use the Page indexing report).

## Re-running the audit

The script is not in the repo. To repeat it, fetch each URL above and compare the fields listed under **How it was tested**. For a quick check of one page, view the source and search for `<title>`, `rel="canonical"`, `og:image` and `application/ld+json`.
