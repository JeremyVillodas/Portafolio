import Container from '../../components/layout/Container/Container';
import Styles from './Skills.module.css';
import SkillsItem from '../../components/ui/SkillItem/SkillItem';
import skillsData from '../../data/SkillsData';
import skillsCategories from '../../data/SkillsCategoriesData';

export default function Skills() {
  return (
    <section id="skills" className={Styles.skills}>
      <Container>
        <div className={Styles.skillsContent}>
          <p className={Styles.skillsTitle}>TECNOLOGIAS Y HERRAMIENTAS</p>
          <div className={Styles.skillsGrid}>
            {skillsCategories.map((category) => {
              const categorySkills = skillsData.filter(
                (skill) => skill.category === category.id,
              );

              return (
                <div key={category.id} className={Styles.skillsCard}>
                  <h3 className={Styles.skillsCardTitle}>{category.name}</h3>

                  <div className={Styles.skillsList}>
                    {categorySkills.map((skill) => (
                      <SkillsItem
                        key={skill.id}
                        icon={skill.icon}
                        name={skill.name}
                      />
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </Container>
    </section>
  );
}
