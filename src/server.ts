import { createServer } from "node:http";
import { addItem, applyDiscount, createCart, totalCents, type CartItem } from "./cart.ts";

const MAX_BODY_BYTES = 10_000;

export function buildServer() {
  return createServer((req, res) => {
    const send = (status: number, body: unknown) => {
      res.writeHead(status, { "content-type": "application/json" });
      res.end(JSON.stringify(body));
    };

    if (req.method === "GET" && req.url === "/health") {
      return send(200, { ok: true });
    }

    if (req.method === "POST" && req.url === "/cart/total") {
      let raw = "";
      req.on("data", (chunk) => {
        raw += chunk;
        if (raw.length > MAX_BODY_BYTES) {
          send(413, { error: "payload too large" });
          req.destroy();
        }
      });
      req.on("end", () => {
        try {
          const body = JSON.parse(raw) as { items: CartItem[]; discountCode?: string };
          let cart = createCart();
          for (const item of body.items ?? []) cart = addItem(cart, item);
          if (body.discountCode) cart = applyDiscount(cart, body.discountCode);
          send(200, { totalCents: totalCents(cart) });
        } catch (err) {
          send(400, { error: (err as Error).message });
        }
      });
      return;
    }

    send(404, { error: "not found" });
  });
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const port = Number(process.env.PORT ?? 3000);
  buildServer().listen(port, () => console.log(`listening on http://localhost:${port}`));
}
