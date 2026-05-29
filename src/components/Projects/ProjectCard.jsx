import { useReveal } from '../../hooks/useReveal';
import { defaultProjectThumbnail } from '../../data/portfolio';
import styles from './ProjectCard.module.css';

export default function ProjectCard({ project, index }) {
  const { ref, isVisible } = useReveal({ threshold: 0.1 });

  return (
    <article
      ref={ref}
      className={`${styles.card} ${project.featured ? styles.featured : ''} ${isVisible ? styles.visible : ''}`}
      style={{ transitionDelay: `${index * 100}ms` }}
    >
      <div className={styles.thumbnail}>
        <img
          src={project.thumbnail ?? defaultProjectThumbnail}
          alt={`${project.title} preview`}
          className={styles.thumbnailImg}
          loading="lazy"
        />
        {project.featured && <span className={styles.badge}>Featured</span>}
      </div>

      <div className={styles.body}>
        <h3 className={styles.title}>{project.title}</h3>
        <p className={styles.description}>{project.description}</p>

        <ul className={styles.tags}>
          {project.tags.map((tag) => (
            <li key={tag} className={styles.tag}>
              {tag}
            </li>
          ))}
        </ul>

        <div className={styles.links}>
          <a
            href={project.liveUrl}
            className={styles.link}
            target="_blank"
            rel="noopener noreferrer"
          >
            Live Demo ↗
          </a>
          <a
            href={project.repoUrl}
            className={`${styles.link} ${styles.linkSecondary}`}
            target="_blank"
            rel="noopener noreferrer"
          >
            Source Code
          </a>
        </div>
      </div>
    </article>
  );
}
