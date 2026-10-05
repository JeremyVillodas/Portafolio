import { Link, useParams } from 'react-router';
import ProjectsData from '../../data/ProjectsData';
import Styles from './ProjectDetails.module.css';
import skillsData from '../../data/SkillsData';
import SkillItem from '../../components/ui/SkillItem/SkillItem';
import RelatedProjectCard from '../../components/ui/RelatedProjectCard/RelatedProjectCard';
import Container from '../../components/layout/Container/Container';
import { ArrowLeftIcon } from '@phosphor-icons/react';
import { useState } from 'react';
export default function ProjectDetails() {
  const [selectedImage, setSelectedImage] = useState(null);
  const { id } = useParams();

  const project = ProjectsData.find((p) => p.id === id);

  if (!project) {
    return <h1>Proyecto no encontrado</h1>;
  }

  const projectTechnologies = skillsData.filter((skill) =>
    project.technologies.includes(skill.id),
  );

  const otherProjects = ProjectsData.filter((p) => p.id !== project.id)
    .sort(() => Math.random() - 0.5)
    .slice(0, 2);

  return (
    <div className={Styles.projectDetails}>
      <Container>
        <main className={Styles.projectDetailsContent}>
          <div className={Styles.projectDetailsHeader}>
            <Link to="/" className={Styles.projectDetailsBack}>
              <ArrowLeftIcon size={16} weight="bold" /> Volver al Inicio
            </Link>
            <p>Jeremy Villodas / {project.name}</p>
          </div>
          <div className={Styles.projectDetailsCover}>
            <img
              src={project.cover}
              alt={project.name}
              className={Styles.projectDetailsCoverImage}
            />
          </div>
          <div className={Styles.projectDetailsInfo}>
            <div className={Styles.projectDetailsDescription}>
              <h3 className={Styles.projectDetailsName}>{project.name}</h3>
              <p className={Styles.projectDetailsDescriptionText}>
                {project.descriptionComplete}
              </p>
            </div>
            <div className={Styles.projectDetailsTechnologies}>
              <div className={Styles.projectDetailsTechnologiesItem}>
                <p className={Styles.projectDetailsTechnologiesTitle}>
                  Rol en el Proyecto
                </p>
                <p className={Styles.projectDetailsTechnologiesText}>
                  {project.role}
                </p>
              </div>
              <div className={Styles.projectDetailsTechnologiesItem}>
                <p className={Styles.projectDetailsTechnologiesTitle}>
                  Tecnologías
                </p>
                <div className={Styles.projectDetailsTechnologiesList}>
                  {projectTechnologies.map((skill) => (
                    <SkillItem key={skill.id} name={skill.name} size="small" />
                  ))}
                </div>
              </div>
              <div className={Styles.projectDetailsLinks}>
                {project.demo !== '' && (
                  <a
                    href={project.demo}
                    className={Styles.projectDetailsLinkUrl}
                  >
                    Ver Demo en Vivo
                  </a>
                )}
                {project.site !== '' && (
                  <a
                    href={project.site}
                    className={Styles.projectDetailsLinkUrl}
                  >
                    Visitar Sitio Web
                  </a>
                )}
                {project.github !== '' && (
                  <a
                    href={project.github}
                    className={Styles.projectDetailsLinkGithub}
                  >
                    Ver Codigo Fuente
                  </a>
                )}
              </div>
            </div>
          </div>
          <section className={Styles.projectDetailsGallery}>
            <h2 className={Styles.projectDetailsGalleryTitle}>
              Galeria de imagenes
            </h2>
            <div className={Styles.projectDetailsGalleryImages}>
              {project.gallery.map((image, index) => (
                <img
                  key={index}
                  src={image.image}
                  alt={image.title}
                  className={Styles.projectDetailsGalleryImage}
                  onClick={() => setSelectedImage(image)}
                />
              ))}
            </div>
          </section>
          <section className={Styles.projectDetailsOtherProjects}>
            <h2 className={Styles.projectDetailsOtherProjectsTitle}>
              {' '}
              Explorar otros proyectos
            </h2>
            <div className={Styles.projectDetailsOtherProjectsList}>
              {otherProjects.map((p) => (
                <RelatedProjectCard key={p.id} project={p} />
              ))}
            </div>
          </section>
        </main>
        {selectedImage && (
          <div
            className={Styles.imageModal}
            onClick={() => setSelectedImage(null)}
          >
            <img
              src={selectedImage.image}
              alt={selectedImage.title}
              className={Styles.imageModalContent}
              onClick={(event) => event.stopPropagation()}
            />
          </div>
        )}
      </Container>
    </div>
  );
}
