import React from 'react';
import { BRAND_INFO, NAV_LINKS } from '../../data/landingContent';
import styles from './Header.module.css';

/**
 * Site header with brand identity, skip link, and accessible primary navigation.
 */
function Header() {
  return (
    <header className={styles.header}>
      <a href="#main-content" className={styles.skipLink}>
        Skip to main content
      </a>

      <div className={`container ${styles.inner}`}>
        <a href="#top" className={styles.brand}>
          <img
            src={BRAND_INFO.logoSrc}
            alt=""
            width="44"
            height="44"
            className={styles.logo}
          />
          <span className={styles.brandText}>
            <span className={styles.brandName}>{BRAND_INFO.name}</span>
            <span className={styles.brandSubtitle}>{BRAND_INFO.subtitle}</span>
          </span>
        </a>

        <nav aria-label="Primary" className={styles.nav}>
          <ul className={styles.navList}>
            {NAV_LINKS.map((link) => (
              <li key={link.id}>
                <a
                  href={link.href}
                  className={link.isCta ? styles.navCta : styles.navLink}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}

export default Header;
