import { useReveal } from '../../hooks/useReveal';
import styles from './SectionHeader.module.css';

export default function SectionHeader({ label, title, subtitle }) {
  const { ref, isVisible } = useReveal();

  return (
    <header
      ref={ref}
      className={`${styles.header} ${isVisible ? styles.visible : ''}`}
    >
      <span className={styles.label}>{label}</span>
      <h2 className={styles.title}>{title}</h2>
      {subtitle && <p className={styles.subtitle}>{subtitle}</p>}
    </header>
  );
}
