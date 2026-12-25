import { NavLink, Outlet } from 'react-router-dom';
import { useCartContext } from '../../context/CartContext.jsx';
import { formatPrice } from '../../utils/formatters.js';
import styles from './Layout.module.css';

function navClass({ isActive }) {
  return isActive ? `${styles.navLink} ${styles.navLinkActive}` : styles.navLink;
}

export default function Layout() {
  const { items } = useCartContext();
  const count = items.reduce((sum, i) => sum + i.quantity, 0);
  const subtotal = items.reduce((sum, i) => sum + i.price * i.quantity, 0);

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

      <aside className={styles.sidebar} aria-label="Сводка корзины">
        <h2>Корзина</h2>
        <p>Товаров: {count}</p>
        <p>Сумма: {formatPrice(subtotal)}</p>
      </aside>

      <main className={styles.main}>
        <Outlet />
      </main>

      <footer className={styles.footer}>© {new Date().getFullYear()} ТехноМаркет</footer>
    </div>
  );
}
