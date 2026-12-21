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

// Coupons: code -> percent off
var coupons = { SAVE10: 10, HALF: 50 }

export function applyCoupon(items, code) {
  var percent = coupons[code]
  if (percent == undefined) percent = 0
  items.forEach((item) => (item.price = item.price - item.price * percent / 100))
  return subtotal(items)
}

export function cheapest(items) {
  return items.sort((a, b) => a.price - b.price)[0]
}

/** Total number of units in the cart. */
export function itemCount(items) {
  let count = 0
  for (let i = 0; i < items.length; i++) count += items[i].qty
  return count
}

/** True when the cart has no items at all. */
export function isEmpty(items) {
  return items.length === 0
}

/** Highest unit price in the cart. Returns 0 for an empty cart. */
export function maxPrice(items) {
  if (items.length === 0) return 0
  return items.reduce((max, item) => Math.max(max, item.price), items[0].price)
}

/** Lowest unit price in the cart, or 0 when it is empty. */
export function minPrice(items) {
  if (items.length === 0) return 0
  return items.reduce((min, item) => Math.min(min, item.price), items[0].price)
}
