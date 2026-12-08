import React from 'react';
import { APPROACH_CONTENT } from '../../data/landingContent';
import styles from './Approach.module.css';

/**
 * Three-step growth methodology rendered from structured content data.
 */
function Approach() {
  return (
    <section
      id="approach"
      aria-labelledby="approach-heading"
      className={styles.section}
    >
      <div className="container">
        <h2 id="approach-heading" className={styles.heading}>
          {APPROACH_CONTENT.heading}
        </h2>

        <ol className={styles.grid}>
          {APPROACH_CONTENT.steps.map((step) => (
            <li key={step.number} className={styles.card}>
              <article className={styles.cardInner}>
                <span className={styles.stepNumber}>{step.number}</span>
                <h3 className={styles.cardTitle}>{step.title}</h3>
                <p className={styles.cardDescription}>{step.description}</p>
              </article>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export default Approach;
