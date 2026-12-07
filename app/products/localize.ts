import { getProductsText } from '../i18n';
import { localePath, type Locale } from '../i18n/config';
import type { Product } from './data';

/**
 * A product with its text in the page language. The facts that never change
 * (name, icons, store link, visual) stay as they are; `path` becomes the address
 * of the product page in that language.
 */
export function localizeProduct(product: Product, locale: Locale): Product {
  if (locale === 'en') return product;

  const text = getProductsText(locale)[product.slug as 'nodupe' | 'pinchpdf'];
  return {
    ...product,
    path: localePath(locale, product.path),
    category: text.category,
    platform: text.platform,
    seoTitle: text.seoTitle,
    seoDescription: text.seoDescription,
    // Meta keywords are ignored by search engines and are written in English.
    keywords: [],
    headline: text.headline,
    shortPitch: text.shortPitch,
    moat: { ...product.moat, ...text.moat },
    metrics: text.metrics,
    highlights: text.highlights,
    workflow: product.workflow.map((step, index) => ({ ...step, ...text.workflow[index] })),
    proof: text.proof,
    audience: text.audience,
    page: { ...product.page, ...text.page },
  };
}
