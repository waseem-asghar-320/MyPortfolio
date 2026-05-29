import { useReveal } from '../../hooks/useReveal';
import styles from './SkillCard.module.css';

export default function SkillCard({ skill, index }) {
  const { ref, isVisible } = useReveal({ threshold: 0.1 });

  return (
    <article
      ref={ref}
      className={`${styles.card} ${isVisible ? styles.visible : ''}`}
      style={{ transitionDelay: `${index * 80}ms` }}
    >
      <div className={styles.iconWrap}>
        <span className={styles.icon}>{skill.icon}</span>
      </div>
      <h3 className={styles.name}>{skill.name}</h3>
      <p className={styles.description}>{skill.description}</p>
      <div className={styles.progressWrap}>
        <div className={styles.progressBar}>
          <div
            className={styles.progressFill}
            style={{ width: isVisible ? `${skill.level}%` : '0%' }}
          />
        </div>
        <span className={styles.level}>{skill.level}%</span>
      </div>
    </article>
  );
}
