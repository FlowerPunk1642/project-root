import { NavLink, Outlet } from 'react-router-dom';
import styles from './Layout.module.css';

function navClass({ isActive }) {
  return isActive ? `${styles.navLink} ${styles.navLinkActive}` : styles.navLink;
}

export default function Layout() {
  return (
    <div className={styles.layout}>
      <header className={styles.header}>
        <NavLink to="/" className={styles.logo}>
          ТехноМаркет
        </NavLink>
        <nav className={styles.nav} aria-label="Основная навигация">
          <NavLink to="/" end className={navClass}>
            Каталог
          </NavLink>
          <NavLink to="/cart" className={navClass}>
            Корзина
          </NavLink>
          <NavLink to="/checkout" className={navClass}>
            Оформление
          </NavLink>
        </nav>
      </header>

      <aside className={styles.sidebar} aria-label="Фильтры">
        <h2>Фильтры</h2>
        <p>Категории и цена появятся здесь.</p>
      </aside>

      <main className={styles.main}>
        <Outlet />
      </main>

      <footer className={styles.footer}>© {new Date().getFullYear()} ТехноМаркет</footer>
    </div>
  );
}
