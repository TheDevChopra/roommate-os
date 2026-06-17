import { Outlet } from 'react-router-dom';
import Navigation from '../components/Navigation';
import styles from './MainLayout.module.css';

export default function MainLayout() {
  return (
    <div className={styles.layout}>
      <main className={styles.mainContent}>
        <Outlet />
      </main>
      <Navigation />
    </div>
  );
}
