import { Outlet } from 'react-router';
import Backgroud from '../../components/background/Backgroud';
import Footer from '../../components/layout/Footer/Footer';
import Header from '../../components/layout/Header/Header';
import styles from './MainLayout.module.css';

export default function MainLayout() {
  return (
    <>
      <Backgroud />
      <div className={styles.page}>
        <Header />
        <main className={styles.main}>
          <Outlet />
        </main>
        <Footer />
      </div>
    </>
  );
}
