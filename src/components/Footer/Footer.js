import React from 'react';
import styles from './Footer.module.css';

function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className={styles.footer}>
      <p>
        &copy; {currentYear} AI-Powered Campus Resource Portal. All Rights
        Reserved.
      </p>
    </footer>
  );
}

export default Footer;