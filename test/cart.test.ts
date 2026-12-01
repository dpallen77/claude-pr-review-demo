import { test } from "node:test";
import assert from "node:assert/strict";
import {
  addItem,
  applyDiscount,
  createCart,
  removeItem,
  subtotalCents,
  totalCents,
} from "../src/cart.ts";

const apple = { sku: "apple", name: "Apple", priceCents: 100, quantity: 2 };
const pear = { sku: "pear", name: "Pear", priceCents: 250, quantity: 1 };

test("adds items and merges duplicate SKUs", () => {
  let cart = addItem(createCart(), apple);
  cart = addItem(cart, { ...apple, quantity: 3 });
  assert.equal(cart.items.length, 1);
  assert.equal(cart.items[0].quantity, 5);
});

test("rejects non-positive quantities", () => {
  assert.throws(() => addItem(createCart(), { ...apple, quantity: 0 }));
  assert.throws(() => addItem(createCart(), { ...apple, quantity: -1 }));
});

test("removes items by SKU", () => {
  let cart = addItem(addItem(createCart(), apple), pear);
  cart = removeItem(cart, "apple");
  assert.deepEqual(cart.items.map((i) => i.sku), ["pear"]);
});

test("computes subtotal", () => {
  const cart = addItem(addItem(createCart(), apple), pear);
  assert.equal(subtotalCents(cart), 450);
});

test("applies discount before tax", () => {
  let cart = addItem(createCart(), { ...pear, quantity: 4 }); // 1000
  cart = applyDiscount(cart, " save10 ");
  assert.equal(totalCents(cart), Math.round(900 * 1.0825));
});

test("rejects unknown discount codes", () => {
  assert.throws(() => applyDiscount(createCart(), "FREE"));
});
