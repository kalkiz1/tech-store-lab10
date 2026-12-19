import { useEffect, useState } from 'react';
import { useParams, useNavigate, useLocation } from 'react-router-dom';
import { getProduct } from '../api/client.js';
import { useCart } from '../context/CartContext.jsx';
import { money } from '../utils/formatters.js';
import ProductImage from '../components/ProductImage.jsx';
import StatusView from '../components/StatusView.jsx';
import styles from '../components/Catalog.module.css';

export default function DetailsPage() {
  const {id} = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const {addProduct,items} = useCart();
  const [request,setRequest] = useState({status:'idle',data:null,id:null,error:''});
  const [retry,setRetry] = useState(0);
  useEffect(() => {
    const controller = new AbortController();
    setRequest({status:'loading',data:null,id,error:''});
    getProduct(id,{signal:controller.signal}).then(data => {
      if (!controller.signal.aborted) setRequest({status:'success',data,id,error:''});
    }).catch(error => {
      if (error.name !== 'AbortError' && !controller.signal.aborted) setRequest({status:'error',data:null,id,error:error.message});
    });
    return () => controller.abort();
  },[id,retry]);
  const back = () => navigate(location.state?.from === '/' ? '/' : '/',{state:{filters:location.state?.filters}});
  const product = request.data;
  const quantity = items.find(item => item.productId === id)?.quantity || 0;
  const status = request.id !== id ? 'loading' : request.status;
  return <section><button className="secondary" onClick={back}>← Назад к каталогу</button>
    {status !== 'success' ? <StatusView status={status} message={request.error} onRetry={() => setRetry(n => n+1)}/> :
      !product ? <StatusView status="empty" message="Товар не найден."/> :
      <article className={`panel ${styles.details}`}>
        <ProductImage className={styles.detailImage} src={product.image} alt={product.title}/>
        <div><p className="muted">{product.category} · ★ {product.rating}</p><h1>{product.title}</h1><p>{product.description}</p><p className={product.inStock ? styles.stock : styles.out}>{product.inStock ? 'В наличии' : 'Нет в наличии'}</p><p className={styles.detailPrice}>{money(product.price)}</p><button disabled={!product.inStock} onClick={() => addProduct(product)}>{quantity ? `В корзине: ${quantity} · Добавить ещё` : 'Добавить в корзину'}</button></div>
      </article>}
  </section>;
}
