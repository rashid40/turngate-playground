/** A tiny shopping cart, just enough code for AI reviewers to comment on. */

export function subtotal(items) {
  return items.reduce((sum, item) => sum + item.price * item.qty, 0)
}

export function applyDiscount(amount, percent) {
  if (percent < 0 || percent > 100) throw new RangeError('percent must be between 0 and 100')
  return Math.round(amount * (100 - percent)) / 100
}

export function total(items, percent = 0) {
  return applyDiscount(subtotal(items), percent)
}
