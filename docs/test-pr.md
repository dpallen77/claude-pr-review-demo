# Sample PR to trigger a review

Make a branch with a few deliberate bugs so you can see what Claude catches:

```bash
git checkout -b test/buggy-bulk-discount
```

Then paste this function at the bottom of `src/cart.ts`:

```ts
// Bulk discount: 20% off when buying 10 or more of an item.
export function applyBulkDiscount(cart: Cart): Cart {
  for (const item of cart.items) {
    if (item.quantity > 10) {             // bug: should be >= 10
      item.priceCents = item.priceCents * 0.8; // bugs: mutates input, non-integer cents
    }
  }
  return cart;
}
```

Commit, push and open a PR:

```bash
git commit -am "Add bulk discount"
git push -u origin test/buggy-bulk-discount
gh pr create --fill
```

Within a few minutes the **Claude Code Review** workflow should post inline
comments. Check progress under the repo's **Actions** tab.
