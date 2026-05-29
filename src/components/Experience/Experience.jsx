import { experience } from '../../data/portfolio';
import SectionHeader from '../SectionHeader/SectionHeader';
import TimelineItem from './TimelineItem';
import styles from './Experience.module.css';

export default function Experience() {
  return (
    <section id="experience" className={styles.section}>
      <div className={styles.container}>
        <SectionHeader
          label="Career"
          title="Work Experience"
          subtitle="My professional journey building products and growing as a developer."
        />
        <div className={styles.timeline}>
          {experience.map((item, index) => (
            <TimelineItem
              key={item.id}
              item={item}
              index={index}
              isLast={index === experience.length - 1}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
