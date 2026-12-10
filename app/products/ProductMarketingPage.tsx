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
import { alternateLanguages, fmt, localePath, ogLocales, type Locale } from '../i18n/config';
import type { Product } from './data';
import { products } from './data';
import { localizeProduct } from './localize';
import { jsonLd } from '../json-ld';

function ProductVisual({ kind, locale }: { kind: 'nodupe' | 'pdf'; locale: Locale }) {
  const visual = getPages(locale).product;

  if (kind === 'pdf') {
    const v = visual.visualPdf;
    return (
      <div className="product-visual pdf-visual" aria-label={v.aria}>
        <div className="pdf-page before">
          <span>{v.original}</span>
          <div className="pdf-block tall" />
          <div className="pdf-line" />
          <div className="pdf-line short" />
        </div>
        <div className="pdf-page after">
          <span>{v.optimized}</span>
          <div className="pdf-block compact" />
          <div className="pdf-line" />
          <div className="pdf-line short" />
        </div>
        <div className="visual-caption">
          <b>{v.caption}</b>
          <p>{v.captionText}</p>
        </div>
      </div>
    );
  }

  const v = visual.visualNodupe;

  return (
    <div className="product-visual nodupe-visual" aria-label={v.aria}>
      <div className="folder-rail">
        <span>{v.exact}</span>
        <span>{v.similar}</span>
        <span>{v.deep}</span>
      </div>
      <div className="dupe-results">
        <div className="result-row safe">
          <span>{v.duplicates}</span>
          <b>{v.duplicatesValue}</b>
        </div>
        <div className="result-row copy">
          <span>{v.similarMedia}</span>
          <b>{v.similarMediaValue}</b>
        </div>
        <div className="result-row review">
          <span>{v.deepReview}</span>
          <b>{v.deepReviewValue}</b>
        </div>
      </div>
      <div className="visual-caption">
        <b>{v.caption}</b>
        <p>{v.captionText}</p>
      </div>
    </div>
  );
}

export function buildProductMetadata(baseProduct: Product, locale: Locale = 'en'): Metadata {
  const product = localizeProduct(baseProduct, locale);

  return {
    title: product.seoTitle,
    description: product.seoDescription,
    keywords: product.keywords.length ? product.keywords : undefined,
    alternates: {
      canonical: product.path,
      languages: alternateLanguages(baseProduct.path),
    },
    openGraph: {
      title: product.seoTitle,
      description: product.seoDescription,
      url: product.path,
      siteName: 'Technowiz Solutions',
      locale: ogLocales[locale],
      images: [{ url: product.socialImage, width: 512, height: 512, alt: `${product.name} icon` }],
      type: 'website',
    },
    twitter: {
      card: 'summary',
      title: product.seoTitle,
      description: product.seoDescription,
      images: [product.socialImage],
    },
  };
}

export function ProductMarketingPage({
  product: baseProduct,
  locale = 'en',
}: {
  product: Product;
  locale?: Locale;
}) {
  const product = localizeProduct(baseProduct, locale);
  const ui = getUi(locale);
  const t = getPages(locale).product;
  const heroSlides = product.page.heroSlides ?? [
    {
      eyebrow: product.page.eyebrow,
      headline: product.headline,
      copy: product.page.promise,
    },
  ];
  const storeNote = fmt(t.storeNote, { link: '\u0000' }).split('\u0000');
  const primaryActionHref = product.page.scanModes ? '#scan-modes' : '#uses';
  const primaryActionLabel = product.page.scanModes
    ? (product.page.scanModes.actionLabel ?? t.defaultModesAction)
    : t.seeUseCases;
  const productNavItems = products.map((item) => {
    const { slug, path, name, category } = localizeProduct(item, locale);
    return { slug, path, name, category };
  });

  const productStructuredData = {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: product.name,
    applicationCategory: product.category,
    operatingSystem: 'Windows',
    description: product.seoDescription,
    image: `${siteUrl}${product.socialImage}`,
    url: `${siteUrl}${product.path}`,
    inLanguage: locale,
    publisher: {
      '@type': 'Organization',
      name: 'Technowiz Solutions',
      url: siteUrl,
      email: contactEmail,
    },
    ...(product.store ? { installUrl: product.store.url, downloadUrl: product.store.url } : {}),
    offers: {
      '@type': 'Offer',
      availability: 'https://schema.org/InStock',
      category: 'Software',
    },
  };

  return (
    <main className={`product-page product-page-${product.slug}`}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLd(productStructuredData) }}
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
        <nav aria-label={fmt(t.navAria, { name: product.name })}>
          <Link href={localePath(locale, '/')}>{ui.nav.home}</Link>
          <Link href={localePath(locale, '/#services')}>{ui.nav.services}</Link>
          <ProductMenu items={productNavItems} activePath={product.path} label={ui.nav.products} />
          <MoreMenu locale={locale} nav={ui.nav} />
          <LanguageMenu locale={locale} path={baseProduct.path} label={ui.nav.language} />
          <ContactPopup
            triggerLabel={ui.nav.contact}
            triggerClassName="nav-button"
            labels={ui.contact}
          />
        </nav>
      </header>

      <section className="product-hero">
        <div className={`product-hero-copy ${heroSlides.length > 1 ? 'product-rotating-hero' : ''}`}>
          <div className="product-kicker">
            <Image src={product.icon} alt="" width={56} height={56} priority />
            <span>{product.category}</span>
          </div>
          <div className="hero-slide-stage">
            {heroSlides.map((slide, index) => (
              <div className="hero-slide" key={slide.headline}>
                <p className="eyebrow">{slide.eyebrow}</p>
                {index === 0 ? (
                  <h1>{slide.headline}</h1>
                ) : (
                  <h2 className="hero-slide-heading">{slide.headline}</h2>
                )}
                <p className="lede">{slide.copy}</p>
              </div>
            ))}
          </div>
          {heroSlides.length > 1 ? (
            <div className="hero-slide-dots" aria-hidden="true">
              {heroSlides.map((slide) => (
                <span key={slide.headline} />
              ))}
            </div>
          ) : null}
          <div className="hero-actions">
            {product.store ? (
              <a className="button primary" href={product.store.url} rel="noopener">
                {t.getFromStore}
              </a>
            ) : null}
            <a className={`button ${product.store ? 'secondary' : 'primary'}`} href={primaryActionHref}>
              {primaryActionLabel}
            </a>
            <ContactPopup
              triggerLabel={t.discuss}
              triggerClassName="button secondary"
              labels={ui.contact}
            />
          </div>
          {product.store ? (
            <p className="store-note">
              {storeNote[0]}
              <a href={product.store.deepLink}>{t.openStoreApp}</a>
              {storeNote[1]}
            </p>
          ) : null}
        </div>
        <ProductVisual kind={product.visual} locale={locale} />
      </section>

      <section className="metric-strip" aria-label={fmt(t.factsAria, { name: product.name })}>
        {product.metrics.map((metric) => (
          <article key={metric.label}>
            <strong>{metric.value}</strong>
            <span>{metric.label}</span>
          </article>
        ))}
      </section>

      {product.page.scanModes ? (
        <section id="scan-modes" className="section-block scan-mode-section">
          <div className="section-heading">
            <p className="eyebrow">{product.page.scanModes.eyebrow ?? t.defaultModesEyebrow}</p>
            <h2>{product.page.scanModes.title}</h2>
            <p>{product.page.scanModes.intro}</p>
          </div>
          <div className="scan-mode-grid">
            {product.page.scanModes.modes.map((mode) => (
              <article key={mode.name}>
                <span>{mode.name}</span>
                <h3>{mode.label}</h3>
                <p>{mode.detail}</p>
              </article>
            ))}
          </div>
        </section>
      ) : null}

      <section className="section-block product-story-section">
        <div className="story-grid">
          <article>
            <p className="eyebrow">{t.theProduct}</p>
            <h2>{product.page.marketTitle}</h2>
            <p>{product.page.marketCopy}</p>
          </article>
          <article className="story-emphasis">
            <p className="eyebrow">{t.whyTechnowiz}</p>
            <h2>{product.page.advantageTitle}</h2>
            <p>{product.page.advantageCopy}</p>
          </article>
        </div>
      </section>

      <section id="uses" className="section-block use-case-section">
        <div className="section-heading">
          <p className="eyebrow">{t.useEyebrow}</p>
          <h2>{t.useTitle}</h2>
        </div>
        <div className="use-case-grid">
          {[product.page.individualUse, product.page.businessUse].map((useCase) => (
            <article key={useCase.title}>
              <h3>{useCase.title}</h3>
              <p>{useCase.intro}</p>
              <ul className="proof-list">
                {useCase.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      <section className="section-block comparison-section">
        <div className="section-heading">
          <p className="eyebrow">{t.betterEyebrow}</p>
          <h2>{t.betterTitle}</h2>
          <p>{product.moat.detail}</p>
        </div>
        <div className="comparison-grid">
          {product.page.comparison.map((item) => (
            <article key={item.title}>
              <span>{product.moat.proofLabel}</span>
              <h3>{item.title}</h3>
              <p>{item.detail}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section-block coverage-section">
        <div className="section-heading">
          <p className="eyebrow">{t.coversEyebrow}</p>
          <h2>{t.coversTitle}</h2>
        </div>
        <div className="coverage-grid">
          {product.page.coverage.map((item) => (
            <article key={item.title}>
              <h3>{item.title}</h3>
              <p>{item.detail}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="workflow" className="section-block workflow-section">
        <div className="section-heading">
          <p className="eyebrow">{t.workflowEyebrow}</p>
          <h2>{t.workflowTitle}</h2>
        </div>
        <div className="workflow-grid">
          {product.workflow.map((step) => (
            <article key={step.step}>
              <span>{step.step}</span>
              <h3>{step.title}</h3>
              <p>{step.detail}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section-block two-column">
        <div>
          <p className="eyebrow">{t.proofEyebrow}</p>
          <h2>{t.proofTitle}</h2>
          <ul className="proof-list">
            {product.proof.map((proof) => (
              <li key={proof}>{proof}</li>
            ))}
          </ul>
        </div>
        <div>
          <p className="eyebrow">{t.fitEyebrow}</p>
          <h2>{t.fitTitle}</h2>
          <ul className="proof-list">
            {product.audience.map((audience) => (
              <li key={audience}>{audience}</li>
            ))}
          </ul>
        </div>
      </section>

      {product.page.getStarted ? (
        <section id="get-started" className="section-block product-story-section">
          <div className="story-grid">
            <article>
              <p className="eyebrow">{product.page.getStarted.eyebrow}</p>
              <h2>{product.page.getStarted.title}</h2>
              <p>{product.page.getStarted.copy}</p>
            </article>
            <article className="story-emphasis">
              <ul className="proof-list">
                {product.page.getStarted.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </article>
          </div>
        </section>
      ) : null}

      <section className="product-final-cta">
        <div>
          <p className="eyebrow">{product.name}</p>
          <h2>{product.page.finalTitle}</h2>
          <p>{product.page.finalCopy}</p>
        </div>
        <div className="final-cta-actions">
          {product.store ? (
            <a className="button primary" href={product.store.url} rel="noopener">
              {t.getFromStore}
            </a>
          ) : null}
          <ContactPopup triggerLabel={t.discuss} labels={ui.contact} />
        </div>
      </section>
      <SiteFooter locale={locale} />
    </main>
  );
}
