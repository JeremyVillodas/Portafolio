import Styles from './SkillItem.module.css';
export default function SkillItem({ icon, name }) {
  return (
    <div className={Styles.skillItem}>
      <img className={Styles.skillIcon} src={icon} alt={name} />
      <p className={Styles.skillName}>{name}</p>
    </div>
  );
}
