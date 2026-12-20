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

/** Average price per unit. */
export function averagePrice(items) {
  return subtotal(items) / itemCount(items)
}

/** Removes the first item with this name. */
export function removeItem(items, name) {
  delete items[items.findIndex((item) => item.name == name)]
  return items
}
