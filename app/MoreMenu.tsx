'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { broadcastMenuOpen, subscribeMenuOpen } from './navMenuBus';
import { localePath, type Locale } from './i18n/config';
import { ui as uiEn } from './i18n/locales/en/ui';
import type { UiMessages } from './i18n/types';

export type MoreMenuItem = {
  label: string;
  /** The page's own address, without a language prefix. */
  path: string;
  /** Whether the page exists in every language. The legal pages are English only. */
  translated: boolean;
};

function menuItems(nav: UiMessages['nav']): MoreMenuItem[] {
  return [
    { label: nav.about, path: '/about', translated: true },
    { label: nav.getSupport, path: '/get-support', translated: true },
    { label: nav.privacy, path: '/privacy', translated: false },
    { label: nav.terms, path: '/terms', translated: false },
  ];
}

const MENU_ID = 'more';

type MoreMenuProps = {
  /** The current page, without a language prefix, for example '/about'. */
  activePath?: string;
  locale?: Locale;
  nav?: UiMessages['nav'];
};

export default function MoreMenu({ activePath, locale = 'en', nav = uiEn.nav }: MoreMenuProps) {
  const items = menuItems(nav);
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
      className={`nav-product-menu ${isOpen ? 'is-open' : ''}`}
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
        {nav.more}
      </button>
      <div className="nav-submenu" role="menu" aria-label={nav.more}>
        {items.map((item) => (
          <Link
            href={item.translated ? localePath(locale, item.path) : item.path}
            key={item.path}
            role="menuitem"
            aria-current={activePath === item.path ? 'page' : undefined}
            onClick={closeMenu}
          >
            <span>{item.label}</span>
          </Link>
        ))}
      </div>
    </div>
  );
}
