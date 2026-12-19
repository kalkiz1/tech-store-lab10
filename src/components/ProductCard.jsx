import { Link, useLocation } from 'react-router-dom';
import { useCart } from '../context/CartContext.jsx';
import { money } from '../utils/formatters.js';
import ProductImage from './ProductImage.jsx';
import styles from './Catalog.module.css';
export default function ProductCard({ product, filters }) {
  const {addProduct, items} = useCart();
  const location = useLocation();
  const quantity = items.find(item => item.productId === product.id)?.quantity || 0;
  return <article className={styles.card}>
    <Link to={'/product/'+product.id} state={{ from:location.pathname, filters }}><ProductImage className={styles.image} src={product.image} alt={product.title}/></Link>
    <div className={styles.cardBody}>
      <div className={styles.meta}><span>{product.category}</span><span>★ {product.rating}</span></div>
      <Link to={'/product/'+product.id} state={{ from:location.pathname, filters }}><h3>{product.title}</h3></Link>
      <span className={product.inStock ? styles.stock : styles.out}>{product.inStock ? 'В наличии' : 'Нет в наличии'}</span>
      <strong className={styles.price}>{money(product.price)}</strong>
      <button disabled={!product.inStock} onClick={() => addProduct(product)}>{quantity ? `В корзине: ${quantity} · +1` : 'В корзину'}</button>
    </div>
  </article>;
}
