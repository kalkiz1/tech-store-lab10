import { Link } from 'react-router-dom';
export default function NotFoundPage() {
  return <section className="panel"><h1>404 — страница не найдена</h1><p className="muted">Проверьте адрес или вернитесь к каталогу.</p><Link className="button" to="/">В каталог</Link></section>;
}
