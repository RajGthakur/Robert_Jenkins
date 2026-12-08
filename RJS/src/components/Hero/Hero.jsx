import React from 'react';
import { HERO_CONTENT } from '../../data/landingContent';
import styles from './Hero.module.css';

/**
 * Hero section introducing the studio value proposition, primary CTA, and vector illustration.
 */
function Hero() {
  return (
    <section aria-labelledby="hero-heading" className={styles.hero}>
      <div className={`container ${styles.grid}`}>
        <div className={styles.content}>
          <p className={styles.eyebrow}>{HERO_CONTENT.eyebrow}</p>
          <h1 id="hero-heading" className={styles.heading}>
            {HERO_CONTENT.heading}
          </h1>
          <p className={styles.description}>{HERO_CONTENT.description}</p>
          <a href={HERO_CONTENT.ctaHref} className={styles.cta}>
            {HERO_CONTENT.ctaLabel}
          </a>
        </div>

        <div className={styles.media}>
          <img
            src={HERO_CONTENT.illustrationSrc}
            alt={HERO_CONTENT.illustrationAlt}
            width="560"
            height="380"
            fetchPriority="high"
            className={styles.illustration}
          />
        </div>
      </div>
    </section>
  );
}

export default Hero;
