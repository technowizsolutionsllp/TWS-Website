import { notFound } from 'next/navigation';
import { isPrefixedLocale, prefixedLocales, type Locale } from './config';

export type LocaleParams = { params: Promise<{ locale: string }> };

/** The languages that get a prefixed route (everything except English). */
export function localeStaticParams() {
  return prefixedLocales.map((locale) => ({ locale }));
}

/** The language of a /[locale]/... route. Anything else, English included, is a 404. */
export async function resolveLocale(params: LocaleParams['params']): Promise<Locale> {
  const { locale } = await params;
  if (!isPrefixedLocale(locale)) notFound();
  return locale;
}
