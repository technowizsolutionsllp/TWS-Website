import { notFound } from 'next/navigation';
import { localeStaticParams, resolveLocale, type LocaleParams } from '../../i18n/params';
import { buildProductMetadata, ProductMarketingPage } from '../../products/ProductMarketingPage';
import { getProduct } from '../../products/data';

export const generateStaticParams = localeStaticParams;

export async function generateMetadata({ params }: LocaleParams) {
  const product = getProduct('nodupe');
  return product ? buildProductMetadata(product, await resolveLocale(params)) : {};
}

export default async function LocalizedNoDupePage({ params }: LocaleParams) {
  const locale = await resolveLocale(params);
  const product = getProduct('nodupe');

  if (!product) {
    notFound();
  }

  return <ProductMarketingPage product={product} locale={locale} />;
}
