import { notFound } from 'next/navigation';
import { localeStaticParams, resolveLocale, type LocaleParams } from '../../i18n/params';
import { buildProductMetadata, ProductMarketingPage } from '../../products/ProductMarketingPage';
import { getProduct } from '../../products/data';

export const generateStaticParams = localeStaticParams;

export async function generateMetadata({ params }: LocaleParams) {
  const product = getProduct('pinchpdf');
  return product ? buildProductMetadata(product, await resolveLocale(params)) : {};
}

export default async function LocalizedPinchPdfPage({ params }: LocaleParams) {
  const locale = await resolveLocale(params);
  const product = getProduct('pinchpdf');

  if (!product) {
    notFound();
  }

  return <ProductMarketingPage product={product} locale={locale} />;
}
