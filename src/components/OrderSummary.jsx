import { money } from '../utils/formatters.js';
import styles from './Shop.module.css';
export default function OrderSummary({ totals }) {
  return <aside className="panel"><h2>Сводка заказа</h2><dl className={styles.summary}>
    <div><dt>Товаров</dt><dd>{totals.count}</dd></div>
    <div><dt>Стоимость без НДС</dt><dd>{money(totals.subtotal)}</dd></div>
    <div><dt>Скидка {totals.discount > 0 ? '10%' : ''}</dt><dd>−{money(totals.discount)}</dd></div>
    <div><dt>НДС (20%)</dt><dd>{money(totals.vat)}</dd></div>
    <div className={styles.total}><dt>Итого</dt><dd>{money(totals.total)}</dd></div>
  </dl><p className="muted">Цены каталога указаны без НДС. Скидка действует от 30 000 ₽.</p></aside>;
}
