import type { Locale } from './config';
import type { PagesMessages, ProductsMessages, UiMessages } from './types';
import { ui as uiEn } from './locales/en/ui';
import { pages as pagesEn } from './locales/en/pages';
import { productsText as productsEn } from './locales/en/products';
import { ui as uiDe } from './locales/de/ui';
import { pages as pagesDe } from './locales/de/pages';
import { productsText as productsDe } from './locales/de/products';
import { ui as uiJa } from './locales/ja/ui';
import { pages as pagesJa } from './locales/ja/pages';
import { productsText as productsJa } from './locales/ja/products';
import { ui as uiFr } from './locales/fr/ui';
import { pages as pagesFr } from './locales/fr/pages';
import { productsText as productsFr } from './locales/fr/products';
import { ui as uiKo } from './locales/ko/ui';
import { pages as pagesKo } from './locales/ko/pages';
import { productsText as productsKo } from './locales/ko/products';
import { ui as uiEs } from './locales/es/ui';
import { pages as pagesEs } from './locales/es/pages';
import { productsText as productsEs } from './locales/es/products';
import { ui as uiIt } from './locales/it/ui';
import { pages as pagesIt } from './locales/it/pages';
import { productsText as productsIt } from './locales/it/products';

// Server side only. Client components get the small UiMessages they need as props,
// so the other languages never reach the browser.

const uiByLocale: Record<Locale, UiMessages> = {
  en: uiEn, de: uiDe, ja: uiJa, fr: uiFr, ko: uiKo, es: uiEs, it: uiIt,
};
const pagesByLocale: Record<Locale, PagesMessages> = {
  en: pagesEn, de: pagesDe, ja: pagesJa, fr: pagesFr, ko: pagesKo, es: pagesEs, it: pagesIt,
};
const productsByLocale: Record<Locale, ProductsMessages> = {
  en: productsEn, de: productsDe, ja: productsJa, fr: productsFr, ko: productsKo, es: productsEs, it: productsIt,
};

export const getUi = (locale: Locale) => uiByLocale[locale];
export const getPages = (locale: Locale) => pagesByLocale[locale];
export const getProductsText = (locale: Locale) => productsByLocale[locale];
