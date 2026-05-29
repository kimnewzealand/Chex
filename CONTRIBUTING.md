# Contributing

## Setup

```bash
pnpm install
```

This installs dependencies and sets up Git hooks via Husky. Hooks run automatically on every commit and include:

- **gitleaks** — scans staged files for secrets
- **typecheck** — runs TypeScript type checking
- **lint** — runs ESLint

If hooks are not running, verify the install completed successfully:

```bash
git config core.hooksPath
# should output: .husky/_
```

## Commands

```bash
make dev          # start dev server
make test         # build then run Playwright tests
make lint         # ESLint check
make typecheck    # TypeScript check
make format       # Prettier format
make format-check # Prettier format check
make ci           # full CI pipeline
```
