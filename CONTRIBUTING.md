# Contributing to chex

## Prerequisites

You will need the following installed locally:

- [Node.js](https://nodejs.org/) 20 or later
- [pnpm](https://pnpm.io/) 9 or later (this repo uses `pnpm-lock.yaml`)
- [GNU Make](https://www.gnu.org/software/make/) (preinstalled on macOS and
  most Linux distros)
- [Git](https://git-scm.com/)
- Vercel Account (for deployment)

Verify your versions:

```bash
node --version
pnpm --version
make --version
```

## Getting started

1. Fork the repository and clone your fork:

   ```bash
   git clone https://github.com/<your-username>/chex.git
   cd chex

## Setup

```bash
make install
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

## Run the project locally

Start the development server:

   ```bash
   make run
   ```

   The app will be available at <http://localhost:3000>.

## Make commands

Available Commands

Run make help to see all available commands:

```
make help          # Show available commands
```

Development Commands

```
make install       # Install all dependencies
make run           # Start UI dev server (localhost:3000)
```

Code Quality Commands

```
make lint          # Run linting checks
make typecheck     # Run TypeScript type checking
make format        # Format code with Prettier (alias for format-fix)
make format-check  # Check code formatting without changes
make build         # Build production bundle
```

Testing Commands

```
make test          # Run all tests
make test-headed   # Run tests with visible browser
```

Utility Commands

```
make clean         # Clean build artifacts and caches
make playwright-install  # Install/update Playwright browsers
make kill-port     # Kill process on port 3000
```

Quick Workflows

```
make ci            # Run all CI checks (recommended before committing)
                   # Runs: typecheck + lint + format:check + build + test
```

## Branching and commits

- Branch off `main` using a descriptive prefix:
  - `feat/<short-description>` — new features
  - `fix/<short-description>` — bug fixes
  - `chore/<short-description>` — tooling, deps, refactors with no behaviour change
  - `docs/<short-description>` — documentation only
- Keep commits small and self-contained.
- Write commit messages in the imperative mood, e.g. `Add color picker dialog`,
  not `Added` or `Adds`.