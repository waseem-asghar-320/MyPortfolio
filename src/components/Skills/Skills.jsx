import { skills } from '../../data/portfolio';
import SectionHeader from '../SectionHeader/SectionHeader';
import SkillCard from './SkillCard';
import styles from './Skills.module.css';

export default function Skills() {
  return (
    <section id="skills" className={styles.section}>
      <div className={styles.container}>
        <SectionHeader
          label="Expertise"
          title="Skills & Technologies"
          subtitle="Tools and technologies I use to build exceptional digital products."
        />
        <div className={styles.grid}>
          {skills.map((skill, index) => (
            <SkillCard key={skill.id} skill={skill} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
