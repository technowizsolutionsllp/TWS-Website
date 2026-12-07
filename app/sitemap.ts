import type { MetadataRoute } from 'next';
import { products } from './products/data';
import { siteUrl } from './company-data';
import { locales, localePath, type Locale } from './i18n/config';

type Entry = MetadataRoute.Sitemap[number];

const absolute = (locale: Locale, path: string) => {
  const localized = localePath(locale, path);
  return localized === '/' ? siteUrl : `${siteUrl}${localized}`;
};

// A page that exists in every language: one entry per language, each listing all of
// them as alternates so crawlers see the whole set.
function translated(
  path: string,
  changeFrequency: NonNullable<Entry['changeFrequency']>,
  priority: number,
): Entry[] {
  const languages: Record<string, string> = {};
  for (const locale of locales) languages[locale] = absolute(locale, path);
  languages['x-default'] = absolute('en', path);

  return locales.map((locale) => ({
    url: absolute(locale, path),
    changeFrequency,
    priority,
    alternates: { languages },
  }));
}

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...translated('/', 'weekly', 1),
    ...translated('/about', 'monthly', 0.8),
    ...translated('/get-support', 'monthly', 0.6),
    ...products.flatMap((product) => translated(product.path, 'weekly', 0.9)),
    // The legal documents are English only.
    {
      url: `${siteUrl}/terms`,
      changeFrequency: 'yearly',
      priority: 0.3,
    },
    {
      url: `${siteUrl}/legal`,
      changeFrequency: 'yearly',
      priority: 0.3,
    },
    {
      url: `${siteUrl}/privacy`,
      changeFrequency: 'yearly',
      priority: 0.3,
    },
  ];
}
