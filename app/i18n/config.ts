// The site languages. They are the languages the PinchPDF and NoDupe apps ship in.
// English is the source and lives at the bare addresses (/about); every other
// language lives under its code (/de/about).

export const locales = ['en', 'de', 'ja', 'fr', 'ko', 'es', 'it'] as const;
export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = 'en';

/** Every language except English, which is served without a prefix. */
export const prefixedLocales = locales.filter((locale) => locale !== defaultLocale);

/** Each language written in itself, as shown in the language menu. */
export const localeNames: Record<Locale, string> = {
  en: 'English',
  de: 'Deutsch',
  ja: '日本語',
  fr: 'Français',
  ko: '한국어',
  es: 'Español',
  it: 'Italiano',
};

/** Open Graph locale codes (language_TERRITORY). */
export const ogLocales: Record<Locale, string> = {
  en: 'en_US',
  de: 'de_DE',
  ja: 'ja_JP',
  fr: 'fr_FR',
  ko: 'ko_KR',
  es: 'es_ES',
  it: 'it_IT',
};

export function isLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value);
}

export function isPrefixedLocale(value: string): value is Locale {
  return isLocale(value) && value !== defaultLocale;
}

/**
 * The address of a site path in a language. `path` starts with "/" and may carry a
 * "#section". localePath('de', '/about') is '/de/about'; localePath('de', '/#services')
 * is '/de#services'; English is returned unchanged.
 */
export function localePath(locale: Locale, path: string): string {
  if (locale === defaultLocale) return path;
  if (path === '/') return `/${locale}`;
  if (path.startsWith('/#') || path.startsWith('/?')) return `/${locale}${path.slice(1)}`;
  return `/${locale}${path}`;
}

/**
 * The hreflang map for one page: every language plus x-default (English). Pass the
 * unprefixed path, for example '/about'. Addresses are relative, so Next resolves
 * them against metadataBase.
 */
export function alternateLanguages(path: string): Record<string, string> {
  const languages: Record<string, string> = {};
  for (const locale of locales) languages[locale] = localePath(locale, path);
  languages['x-default'] = localePath(defaultLocale, path);
  return languages;
}

/** Replace {name} placeholders. Placeholders that have no value are left as written. */
export function fmt(template: string, values: Record<string, string | number>): string {
  return template.replace(/\{(\w+)\}/g, (match, key: string) =>
    key in values ? String(values[key]) : match,
  );
}
