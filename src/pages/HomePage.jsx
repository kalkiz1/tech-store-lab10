import { useEffect, useMemo, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { searchProducts } from '../api/client.js';
import { useDebounce } from '../hooks/useDebounce.js';
import { validateRange } from '../utils/validators.js';
import FilterBar from '../components/FilterBar.jsx';
import ProductCard from '../components/ProductCard.jsx';
import StatusView from '../components/StatusView.jsx';
import styles from '../components/Catalog.module.css';

const emptyFilters = {query:'',category:'',min:'',max:'',inStock:false};
export default function HomePage() {
  const location = useLocation();
  const [filters,setFilters] = useState(() => ({...emptyFilters,...location.state?.filters}));
  const query = filters.query.trim();
  const debouncedQuery = useDebounce(query,300);
  const [request,setRequest] = useState({status:'idle',data:[],error:'',query:null});
  const [retry,setRetry] = useState(0);
  useEffect(() => {
    if (query !== debouncedQuery) return;
    const controller = new AbortController();
    setRequest(old => ({...old,status:'loading',error:'',query:debouncedQuery}));
    searchProducts(debouncedQuery,{signal:controller.signal}).then(data => {
      if (!controller.signal.aborted) setRequest({status:'success',data,error:'',query:debouncedQuery});
    }).catch(error => {
      if (error.name !== 'AbortError' && !controller.signal.aborted) setRequest({status:'error',data:[],error:error.message,query:debouncedQuery});
    });
    return () => controller.abort();
  },[query,debouncedQuery,retry]);

  const error = validateRange(filters.min,filters.max);
  const visible = useMemo(() => error ? [] : request.data.filter(product =>
    (!filters.category || product.category === filters.category) &&
    (!filters.inStock || product.inStock) &&
    (filters.min === '' || product.price >= Number(filters.min)) &&
    (filters.max === '' || product.price <= Number(filters.max))
  ),[request.data,filters.category,filters.inStock,filters.min,filters.max,error]);
  const status = query !== request.query ? 'loading' : request.status;
  return <section><h1>Каталог электроники</h1><p className="muted">Техника для работы, учёбы и повседневной жизни.</p>
    <FilterBar filters={filters} onChange={setFilters} onReset={() => setFilters(emptyFilters)} error={error}/>
    {!error && (status !== 'success' ? <StatusView status={status} message={request.error} onRetry={() => setRetry(n => n+1)}/> :
      <><div className={styles.resultHead}><h2>Товары</h2><span className="muted" role="status">Найдено: {visible.length}</span></div>
        {visible.length ? <div className={styles.cards}>{visible.map(product => <ProductCard key={product.id} product={product} filters={filters}/>)}</div> : <StatusView status="empty"/>}</>)}
  </section>;
}
