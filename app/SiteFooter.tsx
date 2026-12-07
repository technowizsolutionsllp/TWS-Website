import Image from 'next/image';
import Link from 'next/link';
import { legalEntityName } from './company-data';
import ContactPopup from './ContactPopup';
import { localePath, type Locale } from './i18n/config';
import { getUi } from './i18n';
import { products } from './products/data';
import { localizeProduct } from './products/localize';

export default function SiteFooter({ locale = 'en' }: { locale?: Locale }) {
  const year = new Date().getFullYear();
  const ui = getUi(locale);
  const footer = ui.footer;

  return (
    <footer className="site-footer-main">
      <div className="site-footer-grid">
        <div className="site-footer-brand">
          <Image
            src="/technowiz-lockup.svg"
            alt="Technowiz Solutions"
            width={240}
            height={65}
          />
          <p>{footer.tagline}</p>
        </div>

        <nav aria-label={footer.products}>
          <p className="site-footer-heading">{footer.products}</p>
          {products.map((product) => (
            <Link href={localizeProduct(product, locale).path} key={product.slug}>
              {product.name}
            </Link>
          ))}
        </nav>

        <nav aria-label={footer.company}>
          <p className="site-footer-heading">{footer.company}</p>
          <Link href={localePath(locale, '/about')}>{ui.nav.about}</Link>
          <Link href={localePath(locale, '/#services')}>{ui.nav.services}</Link>
          <Link href={localePath(locale, '/get-support')}>{ui.nav.getSupport}</Link>
          <ContactPopup
            triggerLabel={ui.nav.contact}
            triggerClassName="footer-nav-button"
            labels={ui.contact}
          />
        </nav>

        <nav aria-label={footer.legal}>
          <p className="site-footer-heading">{footer.legal}</p>
          <Link href="/privacy">{ui.nav.privacy}</Link>
          <Link href="/terms">{ui.nav.terms}</Link>
        </nav>
      </div>

      <div className="site-footer-bottom">
        <p>
          &copy; {year} {legalEntityName}. {footer.rights}
        </p>
      </div>
    </footer>
  );
}
