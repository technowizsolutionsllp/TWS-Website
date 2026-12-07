// The site is translated into the languages the PinchPDF and NoDupe apps ship in.
// TypeScript already fails the build when a language is missing a key. These tests
// catch what types cannot: empty strings, lost {placeholders}, a service list that
// drifted out of order, and wrong language addresses.

import { describe, expect, it } from 'vitest';
import sitemap from '../app/sitemap';
import { services } from '../app/company-data';
import { getPages, getProductsText, getUi } from '../app/i18n';
import {
  alternateLanguages,
  defaultLocale,
  fmt,
  isLocale,
  isPrefixedLocale,
  localePath,
  locales,
  ogLocales,
  prefixedLocales,
} from '../app/i18n/config';
import { products } from '../app/products/data';
import { localizeProduct } from '../app/products/localize';

/** Every string in a message tree, with the path that leads to it. */
function strings(value: unknown, path = ''): [string, string][] {
  if (typeof value === 'string') return [[path, value]];
  if (Array.isArray(value)) return value.flatMap((item, i) => strings(item, `${path}[${i}]`));
  if (value && typeof value === 'object') {
    return Object.entries(value).flatMap(([key, item]) => strings(item, path ? `${path}.${key}` : key));
  }
  return [];
}

const placeholders = (text: string) => [...text.matchAll(/\{(\w+)\}/g)].map((m) => m[1]).sort();

const trees = {
  ui: getUi,
  pages: getPages,
  products: getProductsText,
} as const;

describe('language set', () => {
  it('is the seven app languages, English first', () => {
    expect([...locales]).toEqual(['en', 'de', 'ja', 'fr', 'ko', 'es', 'it']);
    expect(defaultLocale).toBe('en');
    expect([...prefixedLocales]).toEqual(['de', 'ja', 'fr', 'ko', 'es', 'it']);
  });

  it('has an Open Graph locale for every language', () => {
    for (const locale of locales) expect(ogLocales[locale]).toMatch(/^[a-z]{2}_[A-Z]{2}$/);
  });

  it('knows which codes are languages', () => {
    expect(isLocale('de')).toBe(true);
    expect(isLocale('xx')).toBe(false);
    expect(isPrefixedLocale('en')).toBe(false);
    expect(isPrefixedLocale('ja')).toBe(true);
  });
});

describe.each(Object.keys(trees) as (keyof typeof trees)[])('%s messages', (name) => {
  const english = strings(trees[name]('en'));

  for (const locale of prefixedLocales) {
    it(`${locale} has the same keys as English, none empty`, () => {
      const translated = strings(trees[name](locale));
      expect(translated.map(([path]) => path)).toEqual(english.map(([path]) => path));
      for (const [path, text] of translated) {
        expect(text.trim(), `${locale} ${name}.${path}`).not.toBe('');
      }
    });

    it(`${locale} keeps every {placeholder} English uses`, () => {
      const translated = new Map(strings(trees[name](locale)));
      for (const [path, text] of english) {
        expect(placeholders(translated.get(path) ?? ''), `${locale} ${name}.${path}`).toEqual(placeholders(text));
      }
    });

    it(`${locale} keeps **bold** and \`code\` markers balanced`, () => {
      for (const [path, text] of strings(trees[name](locale))) {
        expect((text.match(/\*\*/g) ?? []).length % 2, `${locale} ${name}.${path}`).toBe(0);
        expect((text.match(/`/g) ?? []).length % 2, `${locale} ${name}.${path}`).toBe(0);
      }
    });
  }
});

describe('services', () => {
  it('has one translated title and detail per service, in the same order', () => {
    for (const locale of locales) {
      expect(getPages(locale).services, locale).toHaveLength(services.length);
    }
  });

  it('has one contact-form label per service', () => {
    for (const locale of locales) {
      expect(getUi(locale).contact.serviceLabels, locale).toHaveLength(services.length);
    }
  });

  it('keeps the English titles as the values the server receives', () => {
    expect(getPages('en').services.map((s) => s.title)).toEqual(services.map((s) => s.title));
    expect(getUi('en').contact.serviceLabels).toEqual(services.map((s) => s.title));
  });
});

describe('addresses', () => {
  it('leaves English at the bare address and prefixes every other language', () => {
    expect(localePath('en', '/about')).toBe('/about');
    expect(localePath('en', '/')).toBe('/');
    expect(localePath('de', '/')).toBe('/de');
    expect(localePath('de', '/about')).toBe('/de/about');
    expect(localePath('ja', '/#services')).toBe('/ja#services');
    expect(localePath('ko', '/pinchpdf')).toBe('/ko/pinchpdf');
  });

  it('lists every language and x-default (English) in hreflang', () => {
    const languages = alternateLanguages('/pinchpdf');
    expect(Object.keys(languages).sort()).toEqual([...locales, 'x-default'].sort());
    expect(languages.en).toBe('/pinchpdf');
    expect(languages['x-default']).toBe('/pinchpdf');
    expect(languages.fr).toBe('/fr/pinchpdf');
  });

  it('fills placeholders and leaves unknown ones as written', () => {
    expect(fmt('Hello {name}, {n} files', { name: 'Ada', n: 3 })).toBe('Hello Ada, 3 files');
    expect(fmt('Hello {name}', {})).toBe('Hello {name}');
  });
});

describe('localized products', () => {
  it('points each product at its own language path', () => {
    for (const product of products) {
      expect(localizeProduct(product, 'en').path).toBe(product.path);
      for (const locale of prefixedLocales) {
        expect(localizeProduct(product, locale).path).toBe(`/${locale}${product.path}`);
      }
    }
  });

  it('keeps the facts that are not text', () => {
    for (const product of products) {
      for (const locale of locales) {
        const localized = localizeProduct(product, locale);
        expect(localized.slug).toBe(product.slug);
        expect(localized.socialImage).toBe(product.socialImage);
        expect(localized.store).toEqual(product.store);
      }
    }
  });
});

describe('sitemap', () => {
  const entries = sitemap();
  const urls = entries.map((entry) => entry.url);

  it('has an entry for every translated page in every language', () => {
    for (const path of ['', '/about', '/get-support', '/pinchpdf', '/nodupe']) {
      for (const locale of locales) {
        const url = `https://technowizsolutions.com${localePath(locale, path || '/') === '/' ? '' : localePath(locale, path || '/')}`;
        expect(urls, url).toContain(url);
      }
    }
  });

  it('gives every translated entry the full hreflang set', () => {
    const translated = entries.filter((entry) => entry.alternates?.languages);
    expect(translated).toHaveLength(5 * locales.length);
    for (const entry of translated) {
      expect(Object.keys(entry.alternates!.languages!).sort()).toEqual([...locales, 'x-default'].sort());
    }
  });

  it('lists the legal pages once, in English only', () => {
    for (const path of ['terms', 'privacy', 'legal']) {
      expect(urls.filter((url) => url.endsWith(`/${path}`))).toEqual([`https://technowizsolutions.com/${path}`]);
    }
  });

  it('has no duplicate URLs', () => {
    expect(new Set(urls).size).toBe(urls.length);
  });
});
