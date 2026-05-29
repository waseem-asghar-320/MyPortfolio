import { siteMeta } from '../../data/portfolio';
import TypedText from './TypedText';
import styles from './Hero.module.css';

export default function Hero() {
  return (
    <section id="home" className={styles.hero}>
      <div className={styles.bgOrbs} aria-hidden="true">
        <div className={styles.orb1} />
        <div className={styles.orb2} />
        <div className={styles.grid} />
      </div>

      <div className={styles.container}>
        <div className={styles.content}>
          <p className={styles.greeting}>
            <span className={styles.wave}>👋</span> Hello, I&apos;m
          </p>
          <h1 className={styles.title}>
            <span className={styles.name}>{siteMeta.name}</span>
          </h1>
          <TypedText />
          <p className={styles.tagline}>{siteMeta.tagline}</p>

          <div className={styles.actions}>
            <a href="#projects" className={styles.primaryBtn}>
              View My Work
              <span className={styles.arrow}>→</span>
            </a>
            <a href="#contact" className={styles.secondaryBtn}>
              Get In Touch
            </a>
          </div>

          <div className={styles.stats}>
            <div className={styles.stat}>
              <span className={styles.statValue}>5+</span>
              <span className={styles.statLabel}>Years Experience</span>
            </div>
            <div className={styles.statDivider} />
            <div className={styles.stat}>
              <span className={styles.statValue}>20+</span>
              <span className={styles.statLabel}>Projects Delivered</span>
            </div>
            <div className={styles.statDivider} />
            <div className={styles.stat}>
              <span className={styles.statValue}>100%</span>
              <span className={styles.statLabel}>Client Focus</span>
            </div>
          </div>
        </div>

        <div className={styles.visual}>
          <div className={styles.avatarRing}>
            <div className={styles.avatar}>
              <img
                src="/hero.png"
                alt={siteMeta.name}
                className={styles.avatarImg}
                width={274}
                height={274}
              />
            </div>
          </div>
          <div className={`${styles.floatingCard} ${styles.card1}`}>
            <span className={styles.cardIcon}>⚛️</span>
            <span>React</span>
          </div>
          <div className={`${styles.floatingCard} ${styles.card2}`}>
            <span className={styles.cardIcon}>🚀</span>
            <span>Ship Fast</span>
          </div>
          <div className={`${styles.floatingCard} ${styles.card3}`}>
            <span className={styles.cardIcon}>✨</span>
            <span>Clean Code</span>
          </div>
        </div>
      </div>

      <a href="#skills" className={styles.scrollHint} aria-label="Scroll to skills">
        <span className={styles.scrollDot} />
      </a>
    </section>
  );
}
