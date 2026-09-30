import skillsData from '../../../data/SkillsData';
import SkillItem from '../../../components/ui/SkillItem/SkillItem';
import Styles from './ProjectCard.module.css';
import { Link } from 'react-router';
export default function ProjectCard({ project }) {
  const projectTechnologies = skillsData.filter((skill) =>
    project.technologies.includes(skill.id),
  );
  return (
    <Link to={`/projects/${project.id}`} className={Styles.projectCard}>
      <div className={Styles.projectImageWrapper}>
        <img
          src={project.cover}
          alt={project.name}
          className={Styles.projectImage}
        />
      </div>
      <div className={Styles.projectContent}>
        <div className={Styles.projectInfo}>
          <h3 className={Styles.projectName}>{project.name}</h3>
          <p className={Styles.projectDescription}>{project.description}</p>
        </div>
        <div className={Styles.projectTechnologies}>
          {projectTechnologies.map((skill) => (
            <SkillItem key={skill.id} name={skill.name} size="small" />
          ))}
        </div>
      </div>
    </Link>
  );
}
