import { useReveal } from '../../hooks/useReveal';
import styles from './TimelineItem.module.css';

export default function TimelineItem({ item, index, isLast }) {
  const { ref, isVisible } = useReveal({ threshold: 0.15 });

  return (
    <article
      ref={ref}
      className={`${styles.item} ${isVisible ? styles.visible : ''} ${index % 2 === 0 ? styles.left : styles.right}`}
      style={{ transitionDelay: `${index * 120}ms` }}
    >
      <div className={styles.marker}>
        <span className={styles.dot} />
        {!isLast && <span className={styles.line} />}
      </div>

      <div className={styles.card}>
        <time className={styles.period}>{item.period}</time>
        <h3 className={styles.role}>{item.role}</h3>
        <p className={styles.company}>{item.company}</p>
        <p className={styles.description}>{item.description}</p>
        <ul className={styles.highlights}>
          {item.highlights.map((highlight) => (
            <li key={highlight}>{highlight}</li>
          ))}
        </ul>
      </div>
    </article>
  );
}
