// Order lookups for the demo shop.

export function lastPage(items, pageSize) {
  const pages = Math.ceil(items.length / pageSize);
  return items.slice((pages - 1) * pageSize, pages * pageSize);
}

export async function findOrders(db, customerName) {
  return db.query('SELECT id, total FROM orders WHERE customer = ? ORDER BY id DESC', [customerName]);
}

export function orderTotal(lines) {
  return lines.reduce((sum, line) => sum + line.price * line.quantity, 0);
}
