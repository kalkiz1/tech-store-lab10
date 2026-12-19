import { NavLink, Outlet } from 'react-router-dom';
import { useCart } from '../context/CartContext.jsx';
import styles from './Layout.module.css';

export default function Layout() {
  const { totals } = useCart();
  const links = [{ to:'/', label:'Каталог' }, { to:'/cart', label:`Корзина (${totals.count})` }, { to:'/checkout', label:'Оформление' }];
  return (
    <div className={styles.layout}>
      <header className={styles.header}>
        <NavLink to="/" className={styles.brand}>tech<span>lab.</span></NavLink>
        <span className={styles.tagline}>Магазин электроники</span>
      </header>
      <aside className={styles.sidebar}>
        <nav aria-label="Основная навигация" className={styles.nav}>
          {links.map(link => <NavLink key={link.to} to={link.to} end={link.to === '/'} className={({isActive}) => isActive ? styles.active : ''}>{link.label}</NavLink>)}
        </nav>
        <div className={styles.note}><strong>Условия заказа</strong><p>Скидка 10% от 30 000 ₽. Доставка или самовывоз.</p></div>
      </aside>
      <main className={styles.main}><Outlet /></main>
      <footer className={styles.footer}>TechLab · учебный проект React</footer>
    </div>
  );
}
