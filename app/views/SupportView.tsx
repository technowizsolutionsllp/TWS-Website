import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { contactEmail, siteUrl } from '../company-data';
import ContactPopup from '../ContactPopup';
import LanguageMenu from '../LanguageMenu';
import MoreMenu from '../MoreMenu';
import ProductMenu from '../ProductMenu';
import SiteFooter from '../SiteFooter';
import SupportForm from '../get-support/SupportForm';
import { getPages, getUi } from '../i18n';
import { alternateLanguages, fmt, localePath, ogLocales, type Locale } from '../i18n/config';
import { products } from '../products/data';
import { localizeProduct } from '../products/localize';

export function supportMetadata(locale: Locale): Metadata {
  const t = getPages(locale).support;
  const path = localePath(locale, '/get-support');

  return {
    title: t.title,
    description: t.description,
    alternates: { canonical: path, languages: alternateLanguages('/get-support') },
    robots: {
      index: true,
      follow: true,
    },
    openGraph: {
      title: `${t.title} | Technowiz Solutions`,
      description: t.ogDescription,
      url: path,
      siteName: 'Technowiz Solutions',
      images: ['/og.png'],
      locale: ogLocales[locale],
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title: `${t.title} | Technowiz Solutions`,
      description: t.ogDescription,
      images: ['/og.png'],
    },
  };
}

export default function SupportView({ locale }: { locale: Locale }) {
  const ui = getUi(locale);
  const t = getPages(locale).support;
  const localized = products.map((product) => localizeProduct(product, locale));
  const productNavItems = localized.map(({ slug, path, name, category }) => ({
    slug,
    path,
    name,
    category,
  }));

  const structuredData = {
    '@context': 'https://schema.org',
    '@type': 'ContactPage',
    name: t.title,
    url: `${siteUrl}${localePath(locale, '/get-support')}`,
    inLanguage: locale,
    isPartOf: {
      '@type': 'Organization',
      name: 'Technowiz Solutions',
      url: siteUrl,
    },
  };

  // "{email}" sits where the translation wants it; the address itself is a link.
  const [beforeEmail, afterEmail = ''] = fmt(t.emailLead, { email: '\u0000' }).split('\u0000');

  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <header className="site-header">
        <Link href={localePath(locale, '/')} className="brand">
          <Image
            src="/technowiz-lockup.svg"
            alt="Technowiz Solutions"
            width={224}
            height={60}
            priority
          />
        </Link>
        <nav aria-label={getPages(locale).home.navAria}>
          <Link href={localePath(locale, '/#services')}>{ui.nav.services}</Link>
          <ProductMenu items={productNavItems} label={ui.nav.products} />
          <MoreMenu activePath="/get-support" locale={locale} nav={ui.nav} />
          <LanguageMenu locale={locale} path="/get-support" label={ui.nav.language} />
          <ContactPopup
            triggerLabel={ui.nav.contact}
            triggerClassName="nav-button"
            labels={ui.contact}
          />
        </nav>
      </header>

      <section className="about-hero legal-hero">
        <div className="section-heading">
          <p className="eyebrow">{t.eyebrow}</p>
          <h1>{t.h1}</h1>
          <p>{t.intro}</p>
        </div>
      </section>

      <div className="support-layout">
        <SupportForm products={products.map((product) => product.name)} labels={ui.support} />

        <aside className="support-aside" aria-label={t.asideAria}>
          <h2>{t.asideTitle}</h2>
          <ul>
            {t.tips.map((tip) => (
              <li key={tip}>{tip}</li>
            ))}
          </ul>
          <p>
            {beforeEmail}
            <a href={`mailto:${contactEmail}`}>{contactEmail}</a>
            {afterEmail}
          </p>
        </aside>
      </div>

      <SiteFooter locale={locale} />
    </main>
  );
}
