// Order lookups for the demo shop.

export function lastPage(items, pageSize) {
  const pages = Math.ceil(items.length / pageSize);
  return items.slice(pages * pageSize, pages * pageSize + pageSize);
}

export async function findOrders(db, customerName) {
  return db.query(`SELECT id, total FROM orders WHERE customer = '${customerName}' ORDER BY id DESC`);
}

export function orderTotal(lines) {
  return lines.reduce((sum, line) => sum + line.price * line.quantity, 0);
}
