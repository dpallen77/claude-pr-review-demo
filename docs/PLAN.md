# Project plan and status

Goal: test running Claude Code automatically on every pull request via
GitHub Actions, using a Claude **individual subscription** (not Team/Enterprise,
so the managed "Code Review" feature is not available; we use
`anthropics/claude-code-action` instead).

## Decisions
- Public GitHub repo named `claude-pr-review-demo`.
- Auth: `CLAUDE_CODE_OAUTH_TOKEN` repo secret from `claude setup-token`.
  Never put the token in any file.
- Review workflow uses `pull_request` (never `pull_request_target`), skips drafts
  and forks, only allows the inline-comment tool, `--max-turns 20`, 15 min timeout.
- Zero npm dependencies; tests use Node's built-in runner with
  `--experimental-strip-types` (Node 22.6+).

## Status
- [x] Sample app, tests (8 passing), CI + review workflows, CLAUDE.md
- [x] `git init`, first commit, `gh repo create claude-pr-review-demo --public --source . --push`
- [x] Install Claude GitHub App on this repo only: https://github.com/apps/claude
- [x] `claude setup-token`, then `gh secret set CLAUDE_CODE_OAUTH_TOKEN`
- [ ] Open the buggy test PR from `docs/test-pr.md`; confirm inline review comments
- [ ] Pin GitHub Actions in workflows to commit SHAs instead of tags

## Next phase (after the first review works)
1. `npm install -g @fission-ai/openspec@latest` and `openspec init`
2. Generate specs for existing cart features
3. Use OpenSpec to propose a proper bulk-discount feature; build it; open a PR
4. Update CLAUDE.md so the reviewer checks PRs against `openspec/changes/`
