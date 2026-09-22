import Backgroud from '../../components/background/Backgroud';
import Header from '../../components/layout/Header/Header';
import styles from './MainLayout.module.css';

export default function MainLayout() {
  return (
    <>
      <Backgroud />
      <div className={styles.page}>
        <Header />
      </div>

      <div>MainLayout5</div>
    </>
  );
}
