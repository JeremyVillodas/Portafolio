import { CodeIcon } from '@phosphor-icons/react';
import Container from '../../components/layout/Container/Container';
import Styles from './Projects.module.css';
import ProjectsData from '../../data/ProjectsData';
import ProjectCard from './components/ProjectCard';
export default function Projects() {
  return (
    <section id="projects" className={Styles.projects}>
      <Container>
        <div className={Styles.projectsContent}>
          <div className={Styles.projectsHeader}>
            <CodeIcon className={Styles.projectsIcon} size={32} weight="bold" />
            <h2 className={Styles.projectsTitle}>Proyectos</h2>
          </div>
          <div className={Styles.projectsGrid}>
            {ProjectsData.map((p) => {
              return <ProjectCard project={p} />;
            })}
          </div>
        </div>
      </Container>
    </section>
  );
}
