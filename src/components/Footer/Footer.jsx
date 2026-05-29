import { siteMeta } from '../../data/portfolio';
import styles from './Footer.module.css';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <p className={styles.copy}>
          © {year}{' '}
          <span className={styles.name}>{siteMeta.name}</span>. Crafted with
          React & CSS Modules.
        </p>
        <a href="#home" className={styles.backToTop}>
          Back to top ↑
        </a>
      </div>
    </footer>
  );
}
