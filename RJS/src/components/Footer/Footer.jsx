import React from 'react';
import { BRAND_INFO } from '../../data/landingContent';
import styles from './Footer.module.css';

/**
 * Site footer landmark with studio tagline.
 */
function Footer() {
  return (
    <footer className={styles.footer}>
      <div className="container">
        <p className={styles.text}>{BRAND_INFO.footerText}</p>
      </div>
    </footer>
  );
}

export default Footer;
