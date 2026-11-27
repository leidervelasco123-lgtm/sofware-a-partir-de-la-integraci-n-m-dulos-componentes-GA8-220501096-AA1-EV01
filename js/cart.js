const CART_KEY = 'aorom-cart-v1';
export function readCart(storage = globalThis.localStorage) {
  try { const value = JSON.parse(storage.getItem(CART_KEY) || '[]'); return Array.isArray(value) ? value.filter(row => row && typeof row.id === 'string' && Number.isInteger(row.quantity) && row.quantity > 0) : []; }
  catch { return []; }
}
export function saveCart(cart, storage = globalThis.localStorage) { storage.setItem(CART_KEY, JSON.stringify(cart)); }
export function addItem(cart, id) { const found = cart.find(row => row.id === id); return found ? cart.map(row => row.id === id ? { ...row, quantity: row.quantity + 1 } : row) : [...cart, { id, quantity: 1 }]; }
export function changeQuantity(cart, id, delta) { return cart.map(row => row.id === id ? { ...row, quantity: row.quantity + delta } : row).filter(row => row.quantity > 0); }
export function cartTotal(cart, products) { return cart.reduce((sum, row) => sum + (products.find(p => p.id === row.id)?.price || 0) * row.quantity, 0); }
