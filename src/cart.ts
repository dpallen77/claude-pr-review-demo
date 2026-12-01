export type CartItem = {
  sku: string;
  name: string;
  priceCents: number;
  quantity: number;
};

export type Cart = {
  items: CartItem[];
  discountCode?: string;
};

const DISCOUNTS: Record<string, number> = {
  SAVE10: 0.1,
  HALFOFF: 0.5,
};

export const TAX_RATE = 0.0825;

export function createCart(): Cart {
  return { items: [] };
}

export function addItem(cart: Cart, item: CartItem): Cart {
  if (!Number.isInteger(item.quantity) || item.quantity <= 0) {
    throw new Error("quantity must be a positive integer");
  }
  if (!Number.isInteger(item.priceCents) || item.priceCents < 0) {
    throw new Error("priceCents must be a non-negative integer");
  }
  const existing = cart.items.find((i) => i.sku === item.sku);
  if (existing) {
    return {
      ...cart,
      items: cart.items.map((i) =>
        i.sku === item.sku ? { ...i, quantity: i.quantity + item.quantity } : i,
      ),
    };
  }
  return { ...cart, items: [...cart.items, { ...item }] };
}

export function removeItem(cart: Cart, sku: string): Cart {
  return { ...cart, items: cart.items.filter((i) => i.sku !== sku) };
}

export function applyDiscount(cart: Cart, code: string): Cart {
  const normalized = code.trim().toUpperCase();
  if (!(normalized in DISCOUNTS)) {
    throw new Error(`unknown discount code: ${code}`);
  }
  return { ...cart, discountCode: normalized };
}

export function subtotalCents(cart: Cart): number {
  return cart.items.reduce((sum, i) => sum + i.priceCents * i.quantity, 0);
}

export function totalCents(cart: Cart): number {
  const subtotal = subtotalCents(cart);
  const rate = cart.discountCode ? DISCOUNTS[cart.discountCode] : 0;
  const discounted = Math.round(subtotal * (1 - rate));
  return Math.round(discounted * (1 + TAX_RATE));
}

// Bulk discount: 20% off when buying 10 or more of an item.
export function applyBulkDiscount(cart: Cart): Cart {
  for (const item of cart.items) {
    if (item.quantity > 10) {
      item.priceCents = item.priceCents * 0.8;
    }
  }
  return cart;
}
