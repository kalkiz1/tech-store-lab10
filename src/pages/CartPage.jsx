import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext.jsx';
import OrderSummary from '../components/OrderSummary.jsx';
import ProductImage from '../components/ProductImage.jsx';
import { money } from '../utils/formatters.js';
import styles from '../components/Shop.module.css';

export default function CartPage() {
  const {items, totals, changeQuantity, removeProduct, clearCart} = useCart();
  return <section><h1>Корзина</h1><p className="muted">Измените количество товаров и проверьте сумму заказа.</p>
    {!items.length ? <div className="panel"><h2>Корзина пока пуста</h2><Link to="/" className="button">К покупкам</Link></div> :
      <div className={styles.twoColumns}><div className="panel"><div className={styles.listHead}><h2>Товары ({totals.count})</h2><button className="danger" onClick={clearCart}>Очистить</button></div>
        {items.map(item => <article className={styles.cartRow} key={item.productId}>
          <ProductImage className={styles.thumb} src={item.image} alt={item.title}/>
          <div className={styles.cartLabel}><Link to={'/product/'+item.productId}>{item.title}</Link><span className="muted">{money(item.price)} / шт.</span><strong>{money(item.price * item.quantity)}</strong></div>
          <div className={styles.quantity}><button className="secondary" disabled={item.quantity <= 1} aria-label={'Уменьшить количество: '+item.title} onClick={() => changeQuantity(item.productId,-1)}>−</button><span>{item.quantity}</span><button className="secondary" aria-label={'Увеличить количество: '+item.title} onClick={() => changeQuantity(item.productId,1)}>+</button></div>
          <button className="danger" aria-label={'Удалить '+item.title} onClick={() => removeProduct(item.productId)}>×</button>
        </article>)}
        </div><div><OrderSummary totals={totals}/><Link to="/checkout" className={`button ${styles.fullButton}`}>Оформить заказ</Link></div></div>}
  </section>;
}
