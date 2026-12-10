'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { broadcastMenuOpen, subscribeMenuOpen } from './navMenuBus';
import { localeNames, localePath, locales, type Locale } from './i18n/config';

const MENU_ID = 'language';

type LanguageMenuProps = {
  locale: Locale;
  /** The current page without a language prefix, for example '/about' or '/'. */
  path: string;
  /** The menu's name in the page language, for screen readers. */
  label: string;
};

// Switches the page to the same page in another language.
export default function LanguageMenu({ locale, path, label }: LanguageMenuProps) {
  const [isOpen, setIsOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  function openMenu() {
    broadcastMenuOpen(MENU_ID);
    setIsOpen(true);
  }

  function closeMenu() {
    setIsOpen(false);
  }

  useEffect(() => {
    function handleDocumentClick(event: MouseEvent) {
      if (!menuRef.current?.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }

    function handleEscape(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setIsOpen(false);
      }
    }

    const unsubscribe = subscribeMenuOpen((id) => {
      if (id !== MENU_ID) {
        setIsOpen(false);
      }
    });

    document.addEventListener('click', handleDocumentClick);
    document.addEventListener('keydown', handleEscape);

    return () => {
      unsubscribe();
      document.removeEventListener('click', handleDocumentClick);
      document.removeEventListener('keydown', handleEscape);
    };
  }, []);

  return (
    <div
      className={`nav-product-menu nav-language-menu ${isOpen ? 'is-open' : ''}`}
      ref={menuRef}
      onMouseEnter={openMenu}
      onMouseLeave={closeMenu}
      onFocus={openMenu}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
          closeMenu();
        }
      }}
    >
      <button
        className="nav-menu-button"
        type="button"
        aria-haspopup="true"
        aria-expanded={isOpen}
        aria-label={`${label}: ${localeNames[locale]}`}
        onClick={() => {
          setIsOpen((current) => {
            const next = !current;
            if (next) {
              broadcastMenuOpen(MENU_ID);
            }
            return next;
          });
        }}
      >
        {localeNames[locale]}
      </button>
      <div className="nav-submenu" role="menu" aria-label={label}>
        {locales.map((code) => (
          <Link
            href={localePath(code, path)}
            key={code}
            lang={code}
            hrefLang={code}
            role="menuitem"
            aria-current={code === locale ? 'page' : undefined}
            onClick={closeMenu}
          >
            <span>{localeNames[code]}</span>
          </Link>
        ))}
      </div>
    </div>
  );
}
