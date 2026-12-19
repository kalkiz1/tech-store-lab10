export function validateRange(min, max) {
  const low = min === '' ? null : Number(min);
  const high = max === '' ? null : Number(max);
  if ((low !== null && (!Number.isFinite(low) || low < 0)) ||
      (high !== null && (!Number.isFinite(high) || high < 0))) return 'Цена должна быть неотрицательным числом.';
  if (low !== null && high !== null && low > high) return 'Цена «от» не может превышать цену «до».';
  return '';
}

export const MAX_COMMENT_LENGTH = 200;

export function validateOrder(draft) {
  const errors = {};
  if (draft.fullName.trim().length < 2) errors.fullName = 'Введите имя и фамилию.';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(draft.email.trim())) errors.email = 'Введите корректный email.';
  const digits = draft.phone.replace(/\D/g,'');
  if (digits.length < 10 || digits.length > 15 || !/^\+?[\d\s()\-]+$/.test(draft.phone.trim())) errors.phone = 'Введите корректный номер телефона.';
  if (draft.deliveryType === 'delivery' && draft.address.trim().length < 5) errors.address = 'Укажите адрес доставки.';
  if (!['delivery','pickup'].includes(draft.deliveryType)) errors.deliveryType = 'Выберите способ получения.';
  if (draft.comment.length > MAX_COMMENT_LENGTH) errors.comment = `Максимальная длина — ${MAX_COMMENT_LENGTH} символов.`;
  return errors;
}
