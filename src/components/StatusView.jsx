import styles from './Catalog.module.css';
export default function StatusView({status, message, onRetry}) {
  if (status === 'idle' || status === 'loading') return <div className={styles.status} role="status"><span className={styles.spinner} />Загрузка...</div>;
  if (status === 'error') return <div className={styles.status} role="alert"><p>{message || 'Не удалось загрузить данные.'}</p><button onClick={onRetry}>Повторить</button></div>;
  return <div className={styles.status} role="status"><p>{message || 'Ничего не найдено. Измените условия поиска.'}</p></div>;
}
