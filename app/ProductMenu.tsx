'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { broadcastMenuOpen, subscribeMenuOpen } from './navMenuBus';

export type ProductNavItem = {
  slug: string;
  path: string;
  name: string;
  category: string;
};

const MENU_ID = 'products';

type ProductMenuProps = {
  items: ProductNavItem[];
  activePath?: string;
  /** The menu's name in the page language. */
  label?: string;
};

export default function ProductMenu({ items = [], activePath, label = 'Products' }: ProductMenuProps) {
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
        {label}
      </button>
      <div className="nav-submenu" role="menu" aria-label={label}>
        {items.map((product) => (
          <Link
            href={product.path}
            key={product.slug}
            role="menuitem"
            aria-current={activePath === product.path ? 'page' : undefined}
            onClick={closeMenu}
          >
            <span>{product.name}</span>
            <small>{product.category}</small>
          </Link>
        ))}
      </div>
    </div>
  );
}
