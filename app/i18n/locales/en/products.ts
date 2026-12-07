import { products, type Product } from '../../../products/data';
import type { ProductsMessages, ProductText } from '../../types';

// English is the source, kept in products/data.ts with the facts that never change
// (paths, icons, store links). This picks out the part a translation replaces.
function textOf(product: Product): ProductText {
  const { page } = product;
  return {
    category: product.category,
    platform: product.platform,
    seoTitle: product.seoTitle,
    seoDescription: product.seoDescription,
    headline: product.headline,
    shortPitch: product.shortPitch,
    moat: {
      title: product.moat.title,
      detail: product.moat.detail,
      proofLabel: product.moat.proofLabel,
    },
    metrics: product.metrics,
    highlights: product.highlights,
    workflow: product.workflow.map(({ title, detail }) => ({ title, detail })),
    proof: product.proof,
    audience: product.audience,
    page: {
      eyebrow: page.eyebrow,
      promise: page.promise,
      marketTitle: page.marketTitle,
      marketCopy: page.marketCopy,
      advantageTitle: page.advantageTitle,
      advantageCopy: page.advantageCopy,
      individualUse: page.individualUse,
      businessUse: page.businessUse,
      comparison: page.comparison,
      coverage: page.coverage,
      scanModes: page.scanModes,
      getStarted: page.getStarted,
      heroSlides: page.heroSlides,
      finalTitle: page.finalTitle,
      finalCopy: page.finalCopy,
    },
  };
}

function byslug(slug: 'nodupe' | 'pinchpdf'): ProductText {
  const product = products.find((item) => item.slug === slug);
  if (!product) throw new Error(`Unknown product: ${slug}`);
  return textOf(product);
}

export const productsText: ProductsMessages = {
  nodupe: byslug('nodupe'),
  pinchpdf: byslug('pinchpdf'),
};
