export function calculateTotals(items) {
  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const count = items.reduce((sum, item) => sum + item.quantity, 0);
  const discount = subtotal >= 30000 ? Math.round(subtotal * 0.1 * 100) / 100 : 0;
  const taxable = subtotal - discount;
  const vat = Math.round(taxable * 0.2 * 100) / 100;
  const total = Math.round((taxable + vat) * 100) / 100;
  return { subtotal, discount, vat, total, count };
}
