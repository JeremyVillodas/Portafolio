import Styles from './SkillItem.module.css';
export default function SkillItem({ icon, name, size = 'normal' }) {
  return (
    <div className={`${Styles.skillItem} ${Styles[size]}`}>
      {icon && <img src={icon} alt={name} className={Styles.skillIcon} />}
      <p className={Styles.skillName}>{name}</p>
    </div>
  );
}
