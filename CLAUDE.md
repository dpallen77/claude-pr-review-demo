# Project guidelines for Claude

This is a small demo app used to test automated PR review.

- All money is integer cents. Flag any floating-point currency math that isn't
  rounded with `Math.round` at the end.
- Discounts are applied **before** tax.
- Functions in `src/cart.ts` must not mutate their input `Cart`; they return a new one.
- Validate all user input coming through `src/server.ts`; bad input returns 400, never 500.
- Every behavior change needs a test in `test/`.
- Run tests with `npm test` (Node 22+, no dependencies).

For project status, decisions and next steps, see `docs/PLAN.md`.
