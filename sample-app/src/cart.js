// A deliberately small shopping-cart module.
// The labs ask Copilot agents to extend this via handoff workflows.

/**
 * Create a new, empty cart.
 * @returns {{ items: Array<{ sku: string, price: number, qty: number }> }}
 */
export function createCart() {
  return { items: [] };
}

/**
 * Add an item to the cart. Adding an existing SKU merges quantities.
 * @param {ReturnType<typeof createCart>} cart
 * @param {{ sku: string, price: number, qty: number }} item
 */
export function addItem(cart, item) {
  const existing = cart.items.find((i) => i.sku === item.sku);
  if (existing) {
    existing.qty += item.qty;
  } else {
    cart.items.push({ ...item });
  }
  return cart;
}

/**
 * Compute the cart subtotal (sum of price * qty).
 * @param {ReturnType<typeof createCart>} cart
 * @returns {number}
 */
export function subtotal(cart) {
  return cart.items.reduce((sum, i) => sum + i.price * i.qty, 0);
}

// Lab exercises (via handoffs) ask you to add, e.g.:
//   - removeItem(cart, sku)
//   - input validation in addItem (reject qty <= 0, price < 0)
//   - applyDiscount(cart, percent)
