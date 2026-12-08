import React from 'react';
import { AUDIENCE_CONTENT } from '../../data/landingContent';
import styles from './Audience.module.css';

/**
 * Target audience callout section.
 */
function Audience() {
  return (
    <section
      id="audience"
      aria-labelledby="audience-heading"
      className={styles.section}
    >
      <div className="container">
        <div className={styles.card}>
          <h2 id="audience-heading" className={styles.heading}>
            {AUDIENCE_CONTENT.heading}
          </h2>
          <p className={styles.description}>{AUDIENCE_CONTENT.description}</p>
        </div>
      </div>
    </section>
  );
}

export default Audience;
