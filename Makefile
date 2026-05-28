.PHONY: help install lint test run dev test-headed format format-check build clean typecheck playwright-install kill-port ci gitleaks knip

# Set shell to bash (Git Bash on Windows, bash on Linux/CI)
SHELL := bash

# Use pnpm from PATH (works in Git Bash if pnpm is in PATH)
PNPM := pnpm

# Default target - show help
help:
	@echo "==============================================="
	@echo "  Chex - Available Make Commands"
	@echo "==============================================="
	@echo ""
	@echo "Development:"
	@echo "  make install          - Install all dependencies"
	@echo "  make run              - Start UI dev server (localhost:3000)"
	@echo "  make dev              - Alias for 'make run'"
	@echo ""
	@echo "Code Quality:"
	@echo "  make lint             - Run linting checks"
	@echo "  make format           - Format code with Prettier (alias for format-fix)"
	@echo "  make format-check     - Check code formatting without changes"
	@echo "  make typecheck        - Run TypeScript type checking"
	@echo ""
	@echo "Build:"
	@echo "  make build            - Build production bundle"
	@echo ""
	@echo "Testing:"
	@echo "  make test             - Run all tests"
	@echo "  make test-headed      - Run tests with visible browser"
	@echo ""
	@echo "Utilities:"
	@echo "  make clean            - Clean build artifacts and caches"
	@echo "  make playwright-install - Install/update Playwright browsers"
	@echo "  make kill-port        - Kill process on port 3000"
	@echo ""
	@echo "Security:"
	@echo "  make gitleaks          - Scan staged files for secrets"
	@echo "  make knip              - Detect unused files, deps, and exports"
	@echo ""
	@echo "Quick Workflows:"
	@echo "  make ci               - Run all CI checks (recommended before committing)"
	@echo "                          Runs: typecheck + lint + format:check + build + test"
	@echo ""

# Installation
install:
	@echo "Installing dependencies..."
	$(PNPM) install
	@echo "✓ Dependencies installed"

# Development server
run:
	@echo "Starting development server on http://localhost:3000..."
	$(PNPM) dev

dev: run

start:
	@echo "Starting production server on http://localhost:3000..."
	$(PNPM) start

# Code quality
lint:
	@echo "Running linting checks..."
	$(PNPM) lint

format:
	@echo "Formatting code with Prettier..."
	$(PNPM) format

format-check:
	@echo "Checking code formatting..."
	$(PNPM) format:check

typecheck:
	@echo "Running TypeScript type checking..."
	$(PNPM) exec tsc --noEmit

# Build
build:
	@echo "Building production bundle..."
	$(PNPM) build

# Testing
test:
	@echo "Running all tests..."
	@$(MAKE) build
	$(PNPM) test

test-headed:
	@echo "Running tests with visible browser..."
	$(PNPM) test:headed

# Utilities
clean:
	@echo "Cleaning build artifacts and caches..."
	rm -rf .next
	rm -rf test-results
	rm -rf playwright-report
	rm -rf node_modules/.cache
	@echo "✓ Clean complete"

playwright-install:
	@echo "Installing/updating Playwright browsers..."
	$(PNPM) exec playwright install

kill-port:
	@echo "Killing process on port 3000..."
	$(PNPM) dlx kill-port 3000

gitleaks:
	@echo "Scanning staged files for secrets..."
	$(PNPM) gitleaks

knip:
	@echo "Detecting unused files, dependencies, and exports..."
	$(PNPM) knip

# Full CI workflow (runs all checks - recommended before committing)
ci:
	@echo "Running full CI workflow..."
	@echo "1/4 Type checking..."
	@$(MAKE) typecheck
	@echo "2/4 Linting..."
	@$(MAKE) lint
	@echo "3/4 Format checking..."
	@$(MAKE) format-check
	@echo "4/4 Building and testing..."
	@$(MAKE) test
	@echo "✓ All CI checks passed!"
