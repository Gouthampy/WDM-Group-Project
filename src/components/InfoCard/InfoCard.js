import React from 'react';
import styles from './InfoCard.module.css';

function InfoCard({ title, iconComponent, iconColor = 'blue', children }) {
  // This lets us pass 'blue', 'green', 'orange' as a prop
  const iconWrapperClass = `${styles.iconWrapper} ${styles[iconColor] || styles.blue}`;

  return (
    <article className={styles.card}>
      <div className={iconWrapperClass}>{iconComponent}</div>
      <div className={styles.cardText}>
        <h3 className={styles.cardTitle}>{title}</h3>
        <div className={styles.cardContent}>{children}</div>
      </div>
    </article>
  );
}

export default InfoCard;