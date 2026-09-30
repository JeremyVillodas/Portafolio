import { Link } from 'react-router';
import Styles from './RelatedProjectCard.module.css';
export default function RelatedProjectCard({ project }) {
  return (
    <Link to={`/projects/${project.id}`} className={Styles.relatedProjectCard}>
      <div className={Styles.realatedProjectImageWrapper}>
        <img
          src={project.cover}
          alt={project.name}
          className={Styles.relatedProjectImage}
        />
      </div>
      <div className={Styles.relatedProjectContent}>
        <p className={Styles.relatedProjectName}>{project.name}</p>
        <p className={Styles.relatedProjectDescription}>
          {project.description}
        </p>
      </div>
    </Link>
  );
}
