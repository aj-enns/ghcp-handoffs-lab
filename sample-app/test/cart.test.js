import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createCart, addItem, subtotal } from '../src/cart.js';

test('new cart is empty', () => {
  const cart = createCart();
  assert.equal(cart.items.length, 0);
  assert.equal(subtotal(cart), 0);
});

test('adding an item increases the subtotal', () => {
  const cart = createCart();
  addItem(cart, { sku: 'A1', price: 10, qty: 2 });
  assert.equal(subtotal(cart), 20);
});

test('adding the same SKU merges quantities', () => {
  const cart = createCart();
  addItem(cart, { sku: 'A1', price: 10, qty: 1 });
  addItem(cart, { sku: 'A1', price: 10, qty: 3 });
  assert.equal(cart.items.length, 1);
  assert.equal(subtotal(cart), 40);
});

// Lab 03: the test-author agent adds failing tests here (e.g. removeItem,
// validation, discounts), then hands off to the test-fixer agent to make
// them pass without editing these tests.
