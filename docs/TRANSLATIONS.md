# Translations

The marketing site is available in the seven languages the PinchPDF and NoDupe apps ship in: English (`en`), German (`de`), Japanese (`ja`), French (`fr`), Korean (`ko`), Spanish (`es`) and Italian (`it`). The list is `locales` in `app/i18n/config.ts`.

## What is translated

| Translated | English only |
|---|---|
| Home, About, Get support, PinchPDF and NoDupe pages | Terms (`/terms`), Privacy (`/privacy`) and the legal index (`/legal`) |
| Header menus, footer, language menu | API error messages returned by the server |
| Contact popup and the support form | The values the forms send (see below) |
| Page titles, descriptions, Open Graph and link-preview text | |

Translated pages link to the legal pages at their English address and label them "(English)". The legal text is not machine-translated on purpose: a wrong translation of a legal document is worse than none.

**The translations are machine drafts**, like the apps' own. They have not had a native review. Have a native speaker read each language before it is promoted, starting with Japanese and Korean.

## Addresses

English lives at the bare address (`/about`). Every other language lives under its code (`/de/about`, `/ja/pinchpdf`). `/en/...` redirects to the bare address. An unknown code, or a legal page under a language (`/de/terms`), returns 404.

## Where the text lives

```
app/i18n/
  config.ts        locales, localePath(), alternateLanguages() (hreflang), fmt()
  types.ts         the shape every language must fill in
  index.ts         getUi / getPages / getProductsText (server only)
  params.ts        resolveLocale() and generateStaticParams for the [locale] pages
  Rich.tsx         **bold** and `code` markup inside a string
  locales/<code>/
    ui.ts          menus, footer, contact popup, support form (small, sent to the browser)
    pages.ts       home, about, support and the product-page labels
    products.ts    product copy (English is derived from app/products/data.ts)
app/[locale]/      the routes for the six other languages
app/views/         HomeView, AboutView, SupportView, shared by English and the other languages
middleware.ts      sets x-locale so app/layout.tsx can write <html lang>
```

`{name}` in a string is a placeholder filled in by `fmt()`. `**text**` is bold and `` `text` `` is code. Keep both exactly as in English.

## Change the English text

English is the source. Edit `en/pages.ts`, `en/ui.ts` or, for product copy, `app/products/data.ts`. TypeScript then fails for any language that has not followed, because every language must fill the same shape. Update each language, or leave the old translation and say so in the pull request.

## Values that must stay English

The server and its Swagger spec know English values. Only the **labels** are translated:

- the support form's "Other / not sure" product (`OTHER_PRODUCT`);
- the contact form's service names (the `<option value>`), in the same order as `services` in `app/company-data.ts`. Each language's `serviceLabels` and `pages.services` must keep that order.

## Names that must match the apps

Feature and mode names on the product pages must be the exact words the app shows, or users search for a name they will not find. Take them from the app's locale files, not from a fresh translation:

- PinchPDF: `src/locales/<code>.json` in the PDF Compressor repository (`autoName`, `targetSizeName`, `fineTuneName`, `modeQuality`, `modeBalanced`, `modeMaximum`). For example German is "Intelligenter Pinch", Japanese is "スマートピンチ".
- NoDupe: `src/locales/<code>.json` in the Duplicate Cleaner repository (the scan modes Exact, Similar and Deep, and Basic for the free-trial counts).

Re-check them when an app renames a mode.

The support form's log help names the **Settings** and **Export logs** buttons. The apps word them differently in some languages (Spanish: PinchPDF "Ajustes", NoDupe "Configuración"; Italian: PinchPDF "Esporta i log", NoDupe "Esporta registri"), so each language's `support.appTerms` in `ui.ts` holds both, and the form shows the selected product's words, or both when no product is chosen. The same applies to NoDupe's "Consolidate Folders" and "Photo Quality Review" and PinchPDF's mode names: copy the app's label.

## Add a language

1. Add the code to `locales`, `localeNames` and `ogLocales` in `app/i18n/config.ts`, and to the matcher in `middleware.ts`.
2. Copy `locales/en` to `locales/<code>` and translate the three files.
3. Import the three files in `app/i18n/index.ts`.
4. Run `npx tsc --noEmit` and `npx vitest run test/i18n.test.ts`.

The routes, hreflang, sitemap and language menu pick the new language up from `locales`.

## Tests

`test/i18n.test.ts` checks, for every language: the same keys as English, no empty strings, the same `{placeholders}`, balanced `**` and backticks, the service lists in step, the addresses, hreflang, and the sitemap. It cannot judge whether a translation is good.

## Japanese and Korean

Both need their own typography. `app/globals.css` sets a font stack, line height and line breaking (`word-break: auto-phrase` for Japanese, `keep-all` for Korean) for `html:lang(ja)` and `html:lang(ko)`, and relaxes the `ch`-based heading width, which is too narrow for full-width characters. Check these two languages by eye after any heading or layout change.

## Not covered

- NoDupe and PinchPDF **in-app** text is translated in the app repositories, not here.
- The admin pages, Insights and the API docs are English only.
