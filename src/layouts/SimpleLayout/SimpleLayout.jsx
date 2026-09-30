import { Outlet } from 'react-router';
import Backgroud from '../../components/background/Backgroud';
import Footer from '../../components/layout/Footer/Footer';
import styles from './SimpleLayout.module.css';

export default function SimpleLayout() {
  return (
    <>
      <Backgroud />
      <div className={styles.page}>
        <main className={styles.main}>
          <Outlet />
        </main>
        <Footer />
      </div>
    </>
  );
}
