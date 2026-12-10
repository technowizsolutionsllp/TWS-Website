import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { siteUrl } from '../company-data';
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

export function homeMetadata(locale: Locale): Metadata {
  const { site } = getPages(locale);
  const path = localePath(locale, '/');

  // English keeps the site-wide title and text from the root layout; it only adds
  // the links to the other languages.
  if (locale === 'en') {
    return { alternates: { canonical: path, languages: alternateLanguages('/') } };
  }

  return {
    title: { absolute: site.title },
    description: site.description,
    alternates: { canonical: path, languages: alternateLanguages('/') },
    openGraph: {
      title: site.title,
      description: site.ogDescription,
      url: path,
      siteName: 'Technowiz Solutions',
      images: ['/og.png'],
      locale: ogLocales[locale],
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title: site.title,
      description: site.ogDescription,
      images: ['/og.png'],
    },
  };
}

function InterfacePreview({ locale }: { locale: Locale }) {
  const { preview } = getPages(locale).home;

  return (
    <div className="hero-visual" aria-label={preview.aria}>
      <div className="preview-topbar">
        <span />
        <span />
        <span />
      </div>
      <div className="preview-grid">
        <div className="preview-panel strong">
          <p>{preview.focus}</p>
          <strong>{preview.focusValue}</strong>
        </div>
        <div className="preview-panel accent">
          <p>{preview.proof}</p>
          <strong>{preview.proofValue}</strong>
        </div>
        <div className="preview-workspace">
          <div className="workspace-line wide" />
          <div className="workspace-line medium" />
          <div className="workspace-step active">
            <span>{preview.map}</span>
            <b>{preview.mapText}</b>
          </div>
          <div className="workspace-step">
            <span>{preview.build}</span>
            <b>{preview.buildText}</b>
          </div>
          <div className="workspace-step">
            <span>{preview.operate}</span>
            <b>{preview.operateText}</b>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function HomeView({ locale }: { locale: Locale }) {
  const pages = getPages(locale);
  const ui = getUi(locale);
  const t = pages.home;
  const localized = products.map((product) => localizeProduct(product, locale));
  const productNavItems = localized.map(({ slug, path, name, category }) => ({
    slug,
    path,
    name,
    category,
  }));
  const homeUrl = locale === 'en' ? siteUrl : `${siteUrl}${localePath(locale, '/')}`;

  const organizationStructuredData = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        '@id': `${siteUrl}/#organization`,
        name: 'Technowiz Solutions',
        url: siteUrl,
        logo: `${siteUrl}/technowiz-lockup.svg`,
        description: pages.site.description,
        knowsAbout: [
          'Software product development',
          'Desktop software development',
          'Workflow automation',
          'IT-enabled services',
          'Technology consulting',
          'Duplicate file cleanup',
          'PDF compression',
        ],
      },
      {
        '@type': 'WebSite',
        '@id': `${siteUrl}/#website`,
        name: 'Technowiz Solutions',
        url: siteUrl,
        inLanguage: locale,
        publisher: {
          '@id': `${siteUrl}/#organization`,
        },
      },
      {
        '@type': 'ItemList',
        name: t.productsEyebrow,
        url: homeUrl,
        itemListElement: localized.map((product, index) => ({
          '@type': 'ListItem',
          position: index + 1,
          url: `${siteUrl}${product.path}`,
          name: product.name,
          description: product.seoDescription,
        })),
      },
      ...pages.services.map((service) => ({
        '@type': 'Service',
        provider: {
          '@id': `${siteUrl}/#organization`,
        },
        name: service.title,
        description: service.detail,
        serviceType: service.title,
      })),
    ],
  };

  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: jsonLd(organizationStructuredData),
        }}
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
          <Link href="#services">{ui.nav.services}</Link>
          <ProductMenu items={productNavItems} label={ui.nav.products} />
          <MoreMenu locale={locale} nav={ui.nav} />
          <LanguageMenu locale={locale} path="/" label={ui.nav.language} />
          <ContactPopup
            triggerLabel={ui.nav.contact}
            triggerClassName="nav-button"
            labels={ui.contact}
          />
        </nav>
      </header>

      <section className="hero-section">
        <div className="hero-copy">
          <p className="eyebrow">{t.eyebrow}</p>
          <h1>{t.h1}</h1>
          <p className="lede">{t.lede}</p>
          <div className="hero-actions">
            <Link className="button primary" href="#services">
              {t.seeWhatWeDo}
            </Link>
            <ContactPopup
              triggerLabel={t.discuss}
              triggerClassName="button secondary"
              labels={ui.contact}
            />
          </div>
        </div>
        <InterfacePreview locale={locale} />
      </section>

      <section className="signal-strip" aria-label={t.strengthsAria}>
        {t.strengths.map((item) => (
          <article key={item.label}>
            <h2>{item.label}</h2>
            <p>{item.detail}</p>
          </article>
        ))}
      </section>

      <section id="services" className="section-block service-section">
        <div className="section-heading">
          <p className="eyebrow">{t.servicesEyebrow}</p>
          <h2>{t.servicesTitle}</h2>
          <p>{t.servicesIntro}</p>
        </div>
        <div className="service-grid">
          {pages.services.map((service) => (
            <article key={service.title}>
              <span>{service.title}</span>
              <p>{service.detail}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section-block">
        <div className="section-heading">
          <p className="eyebrow">{t.howEyebrow}</p>
          <h2>{t.howTitle}</h2>
          <p>{t.howIntro}</p>
        </div>
        <div className="engagement-grid">
          {t.steps.map((step, index) => (
            <article key={step.title}>
              <span>{String(index + 1).padStart(2, '0')}</span>
              <h3>{step.title}</h3>
              <p>{step.detail}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="products" className="section-block product-proof-section">
        <div className="section-heading">
          <p className="eyebrow">{t.productsEyebrow}</p>
          <h2>{t.productsTitle}</h2>
          <p>{t.productsIntro}</p>
        </div>

        <div className="product-grid">
          {localized.map((product) => (
            <article className="product-card" key={product.slug}>
              <div className="product-card-head">
                <Image src={product.icon} alt="" width={56} height={56} />
                <span>{product.platform}</span>
              </div>
              <h3>{product.name}</h3>
              <p>{product.shortPitch}</p>
              <div className="moat-callout">
                <span>{product.moat.proofLabel}</span>
                <strong>{product.moat.title}</strong>
                <p>{product.moat.detail}</p>
              </div>
              <ul>
                {product.highlights.slice(0, 3).map((highlight) => (
                  <li key={highlight}>{highlight}</li>
                ))}
              </ul>
              <Link className="text-link" href={product.path}>
                {t.openProduct}
              </Link>
            </article>
          ))}
        </div>
      </section>

      <section className="section-block research-section">
        <div className="section-heading">
          <p className="eyebrow">{t.positionEyebrow}</p>
          <h2>{t.positionTitle}</h2>
          <p>{t.positionIntro}</p>
        </div>
      </section>

      <footer id="contact" className="site-footer">
        <div>
          <p className="eyebrow">Technowiz Solutions</p>
          <h2>{t.footerTitle}</h2>
        </div>
        <ContactPopup triggerLabel={t.discuss} labels={ui.contact} />
      </footer>
      <SiteFooter locale={locale} />
    </main>
  );
}
