// ============================================
// FILE 1: web/components/layout/Header.tsx - NO TOP BAR
// ============================================

import Link from 'next/link';
import Navbar from './Navbar';

export default function Header() {
  return (
    <header className="header">
      <div className="header__main">
        <div className="header__container">
          {/* Logo + Company Name */}
          <Link href="/" className="header__branding">
            <div className="header__logo">
              <img
                src="/images/logo.png"
                alt="Hamza Engineering"
                width={70}
                height={70}
              />
            </div>
            <h1 className="header__company-name">Hamza Engineering</h1>
          </Link>
          
          {/* Navigation */}
          <Navbar />
        </div>
      </div>
    </header>
  );
}