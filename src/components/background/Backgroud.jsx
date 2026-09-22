import Styles from './Background.module.css';
export default function Backgroud() {
  return (
    <div className={Styles.background} aria-hidden="true">
      <span
        className={`${Styles.backgroundCircle} ${Styles.backgroundCircle1}`}
      ></span>
      <span
        className={`${Styles.backgroundCircle} ${Styles.backgroundCircle2}`}
      ></span>
      <span
        className={`${Styles.backgroundCircle} ${Styles.backgroundCircle3}`}
      ></span>
    </div>
  );
}
