import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { contactEmail, siteUrl } from '../company-data';
import ContactPopup from '../ContactPopup';
import LanguageMenu from '../LanguageMenu';
import MoreMenu from '../MoreMenu';
import ProductMenu from '../ProductMenu';
import SiteFooter from '../SiteFooter';
import { getPages, getUi } from '../i18n';
import { alternateLanguages, localePath, ogLocales, type Locale } from '../i18n/config';
import { products } from '../products/data';
import { localizeProduct } from '../products/localize';
import { jsonLd } from '../json-ld';

export function aboutMetadata(locale: Locale): Metadata {
  const t = getPages(locale).about;
  const path = localePath(locale, '/about');

  return {
    title: { absolute: t.title },
    description: t.description,
    ...(locale === 'en'
      ? {
          keywords: [
            'about Technowiz Solutions',
            'local-first software company',
            'desktop software company',
            'workflow automation company',
            'IT enabled services company',
          ],
        }
      : {}),
    alternates: { canonical: path, languages: alternateLanguages('/about') },
    openGraph: {
      title: t.title,
      description: t.ogDescription,
      url: path,
      siteName: 'Technowiz Solutions',
      images: ['/og.png'],
      locale: ogLocales[locale],
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title: t.title,
      description: t.ogDescription,
      images: ['/og.png'],
    },
  };
}

export default function AboutView({ locale }: { locale: Locale }) {
  const pages = getPages(locale);
  const ui = getUi(locale);
  const t = pages.about;
  const localized = products.map((product) => localizeProduct(product, locale));
  const productNavItems = localized.map(({ slug, path, name, category }) => ({
    slug,
    path,
    name,
    category,
  }));

  const aboutStructuredData = {
    '@context': 'https://schema.org',
    '@type': 'AboutPage',
    name: t.title,
    url: `${siteUrl}${localePath(locale, '/about')}`,
    inLanguage: locale,
    description: t.schemaDescription,
    about: {
      '@type': 'Organization',
      name: 'Technowiz Solutions',
      url: siteUrl,
      email: contactEmail,
      address: {
        '@type': 'PostalAddress',
        addressLocality: 'Mumbai',
        addressRegion: 'Maharashtra',
        addressCountry: 'IN',
      },
    },
    mainEntity: {
      '@type': 'Organization',
      name: 'Technowiz Solutions',
      url: siteUrl,
      knowsAbout: [
        'Local-first software',
        'Desktop application engineering',
        'Workflow automation',
        'Duplicate file cleanup',
        'PDF compression',
        'IT-enabled services',
      ],
    },
  };

  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLd(aboutStructuredData) }}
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
        <nav aria-label={t.navAria}>
          <Link href={localePath(locale, '/')}>{ui.nav.home}</Link>
          <Link href={localePath(locale, '/#services')}>{ui.nav.services}</Link>
          <ProductMenu items={productNavItems} label={ui.nav.products} />
          <MoreMenu activePath="/about" locale={locale} nav={ui.nav} />
          <LanguageMenu locale={locale} path="/about" label={ui.nav.language} />
          <ContactPopup
            triggerLabel={ui.nav.contact}
            triggerClassName="nav-button"
            labels={ui.contact}
          />
        </nav>
      </header>

      <section className="about-hero">
        <div className="section-heading">
          <p className="eyebrow">{t.eyebrow}</p>
          <h1>{t.h1}</h1>
          <p>{t.intro}</p>
        </div>
      </section>

      <section className="about-facts" aria-label={t.factsAria}>
        <article>
          <span>{t.location}</span>
          <strong>{t.locationValue}</strong>
        </article>
        <article>
          <span>{t.contact}</span>
          <strong>{contactEmail}</strong>
        </article>
      </section>

      <section className="section-block about-focus-section">
        <div className="section-heading">
          <p className="eyebrow">{t.focusEyebrow}</p>
          <h2>{t.focusTitle}</h2>
          <p>{t.focusText}</p>
        </div>
        <div className="about-product-list">
          {localized.map((product) => (
            <Link href={product.path} key={product.slug}>
              <span>{product.category}</span>
              <strong>{product.name}</strong>
              <p>{product.shortPitch}</p>
            </Link>
          ))}
        </div>
      </section>

      <section className="section-block">
        <div className="section-heading">
          <p className="eyebrow">{t.principlesEyebrow}</p>
          <h2>{t.principlesTitle}</h2>
        </div>
        <div className="principle-grid">
          {t.principles.map((principle) => (
            <article key={principle.title}>
              <h3>{principle.title}</h3>
              <p>{principle.detail}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="site-footer">
        <div>
          <p className="eyebrow">{t.ctaEyebrow}</p>
          <h2>{t.ctaTitle}</h2>
        </div>
        <ContactPopup triggerLabel={pages.home.discuss} labels={ui.contact} />
      </section>
      <SiteFooter locale={locale} />
    </main>
  );
}
