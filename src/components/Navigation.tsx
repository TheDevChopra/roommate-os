import { NavLink } from 'react-router-dom';
import { Home, Scroll, Refrigerator, Archive, Home as HouseIcon } from 'lucide-react';
import clsx from 'clsx';
import styles from './Navigation.module.css';

const navItems = [
  { path: '/home', icon: Home, label: 'Home' },
  { path: '/quests', icon: Scroll, label: 'Quests' },
  { path: '/fridge', icon: Refrigerator, label: 'Fridge' },
  { path: '/vault', icon: Archive, label: 'Vault' },
  { path: '/house', icon: HouseIcon, label: 'House' },
];

export default function Navigation() {
  return (
    <nav className={styles.navContainer}>
      <div className={styles.navInner}>
        {navItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) =>
              clsx(styles.navItem, isActive && styles.active)
            }
          >
            {({ isActive }) => (
              <>
                <div className={clsx(styles.iconWrapper, isActive && styles.activeIconWrapper)}>
                  <item.icon className={styles.icon} size={24} strokeWidth={isActive ? 2.5 : 2} />
                </div>
                <span className={styles.label}>{item.label}</span>
              </>
            )}
          </NavLink>
        ))}
      </div>
    </nav>
  );
}
