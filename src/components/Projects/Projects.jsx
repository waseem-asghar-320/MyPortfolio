import { projects } from '../../data/portfolio';
import SectionHeader from '../SectionHeader/SectionHeader';
import ProjectCard from './ProjectCard';
import styles from './Projects.module.css';

export default function Projects() {
  return (
    <section id="projects" className={styles.section}>
      <div className={styles.container}>
        <SectionHeader
          label="Portfolio"
          title="Featured Projects"
          subtitle="A selection of work that showcases my approach to building modern web applications."
        />
        <div className={styles.grid}>
          {projects.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
