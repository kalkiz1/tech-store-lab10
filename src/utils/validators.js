export function validateRange(min, max) {
  const low = min === '' ? null : Number(min);
  const high = max === '' ? null : Number(max);
  if ((low !== null && (!Number.isFinite(low) || low < 0)) ||
      (high !== null && (!Number.isFinite(high) || high < 0))) return 'Цена должна быть неотрицательным числом.';
  if (low !== null && high !== null && low > high) return 'Цена «от» не может превышать цену «до».';
  return '';
}
