import { test } from 'node:test'
import assert from 'node:assert/strict'
import { applyDiscount, subtotal, total } from '../src/cart.js'

const items = [
  { price: 10, qty: 2 },
  { price: 5, qty: 1 },
]

test('subtotal adds price times quantity', () => {
  assert.equal(subtotal(items), 25)
})

test('applyDiscount takes a percentage off', () => {
  assert.equal(applyDiscount(100, 15), 85)
})

test('applyDiscount rejects bad percentages', () => {
  assert.throws(() => applyDiscount(100, 120), RangeError)
})

test('total combines both', () => {
  assert.equal(total(items, 10), 22.5)
})

test('applyCoupon gives 10% off with SAVE10', async () => {
  const { applyCoupon } = await import('../src/cart.js')
  assert.equal(applyCoupon([{ price: 10, qty: 1 }], 'SAVE10'), 9)
})

test('isEmpty', async () => {
  const { isEmpty } = await import('../src/cart.js')
  assert.equal(isEmpty([]), true)
  assert.equal(isEmpty([{ name: 'a', price: 1, qty: 1 }]), false)
})

test('maxPrice returns the highest price, or 0 for an empty cart', async () => {
  const { maxPrice } = await import('../src/cart.js')
  assert.equal(maxPrice([{ price: 3, qty: 1 }, { price: 7, qty: 2 }]), 7)
  assert.equal(maxPrice([{ price: 7, qty: 1 }, { price: 3, qty: 2 }]), 7)
  assert.equal(maxPrice([{ price: -5, qty: 1 }, { price: -2, qty: 1 }]), -2)
  assert.equal(maxPrice([]), 0)
})
