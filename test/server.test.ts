import { test } from "node:test";
import assert from "node:assert/strict";
import type { AddressInfo } from "node:net";
import { buildServer } from "../src/server.ts";

test("POST /cart/total returns the total", async () => {
  const server = buildServer().listen(0);
  try {
    const { port } = server.address() as AddressInfo;
    const res = await fetch(`http://127.0.0.1:${port}/cart/total`, {
      method: "POST",
      body: JSON.stringify({
        items: [{ sku: "a", name: "A", priceCents: 1000, quantity: 1 }],
        discountCode: "HALFOFF",
      }),
    });
    assert.equal(res.status, 200);
    assert.deepEqual(await res.json(), { totalCents: Math.round(500 * 1.0825) });
  } finally {
    server.close();
  }
});

test("bad input returns 400", async () => {
  const server = buildServer().listen(0);
  try {
    const { port } = server.address() as AddressInfo;
    const res = await fetch(`http://127.0.0.1:${port}/cart/total`, {
      method: "POST",
      body: "not json",
    });
    assert.equal(res.status, 400);
  } finally {
    server.close();
  }
});
