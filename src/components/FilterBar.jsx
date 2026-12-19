import { categories } from '../api/client.js';
import styles from './Catalog.module.css';
export default function FilterBar({ filters, onChange, onReset, error }) {
  const update = (key, value) => onChange(old => ({ ...old, [key]:value }));
  return <aside className={`panel ${styles.filterPanel}`} aria-label="Фильтры каталога">
    <div className={styles.filterHead}><h2>Фильтры</h2><button className="secondary" onClick={onReset}>Сбросить</button></div>
    <div className={styles.fields}>
      <label>Поиск<input type="search" value={filters.query} placeholder="Название товара" onChange={e => update('query',e.target.value)}/></label>
      <label>Категория<select value={filters.category} onChange={e => update('category',e.target.value)}><option value="">Все категории</option>{categories.map(category => <option key={category}>{category}</option>)}</select></label>
      <div className={styles.priceFields}>
        <label>Цена от<input type="number" value={filters.min} min="0" placeholder="0" aria-invalid={Boolean(error)} aria-describedby={error ? 'range-error' : undefined} onChange={e => update('min',e.target.value)}/></label>
        <label>Цена до<input type="number" value={filters.max} min="0" placeholder="Любая" aria-invalid={Boolean(error)} aria-describedby={error ? 'range-error' : undefined} onChange={e => update('max',e.target.value)}/></label>
      </div>
      <label className={styles.checkbox}><input type="checkbox" checked={filters.inStock} onChange={e => update('inStock',e.target.checked)}/> Только в наличии</label>
    </div>
    {error && <p className="error" id="range-error" role="alert">{error}</p>}
  </aside>;
}
