# claude-pr-review-demo

A tiny TypeScript shopping-cart library + HTTP API, used to test running
Claude Code automatically on every pull request with GitHub Actions.

- `src/cart.ts` – cart logic (integer cents, discounts, tax)
- `src/server.ts` – `GET /health`, `POST /cart/total`
- `test/` – Node built-in test runner, no dependencies

```bash
npm test     # run tests (Node 22.6+)
npm start    # http://localhost:3000
```

## Workflows

- `.github/workflows/ci.yml` – runs tests on every PR and push to `main`
- `.github/workflows/claude-code-review.yml` – Claude reviews every non-draft PR
  and posts inline comments. Authenticates with the `CLAUDE_CODE_OAUTH_TOKEN`
  repository secret (your Claude subscription).

## Setup

1. Install the Claude GitHub App on this repo: https://github.com/apps/claude
2. `claude setup-token` and copy the token
3. `gh secret set CLAUDE_CODE_OAUTH_TOKEN` and paste it when prompted
4. Open a PR – see `docs/test-pr.md` for a ready-made buggy change
