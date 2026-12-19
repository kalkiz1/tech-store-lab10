import { useState } from 'react';
import { MAX_COMMENT_LENGTH, validateOrder } from '../utils/validators.js';
import styles from './CheckoutForm.module.css';

const initialDraft = {fullName:'',email:'',phone:'',address:'',deliveryType:'delivery',comment:''};
export default function CheckoutForm({onSubmit}) {
  const [draft,setDraft] = useState(initialDraft);
  const [touched,setTouched] = useState({});
  const [submitted,setSubmitted] = useState(false);
  const errors = validateOrder(draft);
  const tooLong = draft.comment.length > MAX_COMMENT_LENGTH;
  const showError = name => Boolean(errors[name]) && (submitted || touched[name] || (name === 'comment' && tooLong));
  const fieldProps = name => ({
    id:name, name, value:draft[name],
    onChange:e => setDraft(old => ({...old,[name]:e.target.value})),
    onBlur:() => setTouched(old => ({...old,[name]:true})),
    'aria-invalid':showError(name),
    'aria-describedby':[showError(name) ? name+'-error' : '', name === 'comment' ? 'comment-counter' : ''].filter(Boolean).join(' ') || undefined,
  });
  const errorMessage = name => showError(name) && <span id={name+'-error'} className="error" role="alert">{errors[name]}</span>;
  function handleSubmit(e) {
    e.preventDefault();
    setSubmitted(true);
    if (Object.keys(errors).length) {
      e.currentTarget.elements.namedItem(Object.keys(errors)[0])?.focus();
      return;
    }
    onSubmit(draft);
  }
  return <form className={`panel ${styles.form}`} noValidate onSubmit={handleSubmit}>
    <h2>Контактные данные</h2>
    <div className={styles.fields}>
      <label htmlFor="fullName">Имя и фамилия<input {...fieldProps('fullName')} autoComplete="name" placeholder="Иван Иванов"/>{errorMessage('fullName')}</label>
      <label htmlFor="email">Электронная почта<input {...fieldProps('email')} type="email" autoComplete="email" placeholder="name@example.com"/>{errorMessage('email')}</label>
      <label htmlFor="phone">Телефон<input {...fieldProps('phone')} type="tel" autoComplete="tel" placeholder="+7 900 000-00-00"/>{errorMessage('phone')}</label>
      <label htmlFor="deliveryType">Способ получения<select {...fieldProps('deliveryType')}><option value="delivery">Доставка</option><option value="pickup">Самовывоз</option></select>{errorMessage('deliveryType')}</label>
      {draft.deliveryType === 'delivery' && <label className={styles.wide} htmlFor="address">Адрес доставки<input {...fieldProps('address')} autoComplete="street-address" placeholder="Город, улица, дом, квартира"/>{errorMessage('address')}</label>}
      <label className={styles.wide} htmlFor="comment">Комментарий к заказу<textarea {...fieldProps('comment')} placeholder="Дополнительные пожелания"/><span id="comment-counter" className={tooLong ? 'error' : 'muted'}>{draft.comment.length} / {MAX_COMMENT_LENGTH}</span>{errorMessage('comment')}</label>
    </div>
    <button disabled={tooLong} type="submit">Подтвердить заказ</button>
    <p className="muted">Учебный режим: заказ не отправляется и оплата не производится.</p>
  </form>;
}
