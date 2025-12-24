// ============================================
// FILE 1: web/components/layout/Navbar.tsx
// ============================================

'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const pathname = usePathname();

  const navLinks = [
    { name: 'Home', href: '/' },
    { name: 'About', href: '/about' },
    { name: 'Products', href: '/products' },
    { name: 'Industries', href: '/industries' },
    { name: 'Contact', href: '/contact' },
  ];

  const isActive = (href: string) => {
    if (href === '/') {
      return pathname === '/';
    }
    return pathname.startsWith(href);
  };

  return (
    <nav className="navbar">
      {/* Mobile Menu Toggle Button */}
      <button
        className="navbar__toggle"
        onClick={() => setIsMenuOpen(!isMenuOpen)}
        aria-expanded={isMenuOpen}
        aria-label="Toggle navigation menu"
      >
        <span className={`navbar__toggle-line ${isMenuOpen ? 'navbar__toggle-line--open' : ''}`}></span>
        <span className={`navbar__toggle-line ${isMenuOpen ? 'navbar__toggle-line--open' : ''}`}></span>
        <span className={`navbar__toggle-line ${isMenuOpen ? 'navbar__toggle-line--open' : ''}`}></span>
      </button>

      {/* Navigation Links */}
      <ul className={`navbar__list ${isMenuOpen ? 'navbar__list--open' : ''}`}>
        {navLinks.map((link) => (
          <li key={link.name} className="navbar__item">
            <Link
              href={link.href}
              className={`navbar__link ${isActive(link.href) ? 'navbar__link--active' : ''}`}
              onClick={() => setIsMenuOpen(false)}
            >
              {link.name}
            </Link>
          </li>
        ))}
      </ul>

      {/* Mobile Overlay */}
      {isMenuOpen && (
        <div 
          className="navbar__overlay" 
          onClick={() => setIsMenuOpen(false)}
        />
      )}
    </nav>
  );
}
