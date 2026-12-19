import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext.jsx';
import CheckoutForm from '../components/CheckoutForm.jsx';
import OrderSummary from '../components/OrderSummary.jsx';
import { money } from '../utils/formatters.js';
import styles from '../components/Shop.module.css';

export default function CheckoutPage() {
  const {items,totals,clearCart} = useCart();
  const [order,setOrder] = useState(null);
  function confirmOrder(draft) {
    if (!items.length) return;
    setOrder({name:draft.fullName.trim(),total:totals.total,deliveryType:draft.deliveryType});
    clearCart();
  }
  if (order) return <section className="panel" role="status"><h1>Заказ оформлен</h1><p>{order.name}, ваш учебный заказ на сумму <strong>{money(order.total)}</strong> принят.</p><p>Получение: {order.deliveryType === 'pickup' ? 'самовывоз' : 'доставка'}.</p><Link className="button" to="/">Вернуться в каталог</Link></section>;
  if (!items.length) return <section><h1>Оформление заказа</h1><div className="panel"><h2>Корзина пуста</h2><p>Добавьте хотя бы один товар, чтобы оформить заказ.</p><Link to="/" className="button">В каталог</Link></div></section>;
  return <section><h1>Оформление заказа</h1><p className="muted">Заполните данные для получения заказа.</p><div className={styles.twoColumns}><CheckoutForm onSubmit={confirmOrder}/><OrderSummary totals={totals}/></div></section>;
}
