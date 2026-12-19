import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { calculateTotals } from '../utils/calculations.js';

const CartContext = createContext(null);
const STORAGE_KEY = 'techlab-cart';

function loadCart() {
  try {
    const parsed = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
    return Array.isArray(parsed) ? parsed.filter(item => item && typeof item.productId === 'string' && typeof item.title === 'string' && Number.isFinite(item.price) && item.price >= 0 && Number.isInteger(item.quantity) && item.quantity > 0) : [];
  } catch { return []; }
}

export function CartProvider({ children }) {
  const [items, setItems] = useState(loadCart);
  useEffect(() => { try { localStorage.setItem(STORAGE_KEY, JSON.stringify(items)); } catch { /* Storage may be disabled. */ } }, [items]);

  function addProduct(product) {
    if (!product.inStock) return;
    setItems(old => old.some(item => item.productId === product.id)
      ? old.map(item => item.productId === product.id ? { ...item, quantity: item.quantity + 1 } : item)
      : [...old, { productId: product.id, title: product.title, price: product.price, image: product.image, quantity: 1 }]);
  }
  function changeQuantity(productId, delta) {
    setItems(old => old.map(item => item.productId === productId ? { ...item, quantity: Math.max(1, item.quantity + delta) } : item));
  }
  function removeProduct(productId) { setItems(old => old.filter(item => item.productId !== productId)); }
  function clearCart() { setItems([]); }
  const totals = useMemo(() => calculateTotals(items), [items]);
  return <CartContext.Provider value={{items, totals, addProduct, changeQuantity, removeProduct, clearCart}}>{children}</CartContext.Provider>;
}

export function useCart() {
  const value = useContext(CartContext);
  if (!value) throw new Error('useCart должен использоваться внутри CartProvider');
  return value;
}
