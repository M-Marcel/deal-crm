.PHONY: setup dev dev-turbo dev-webpack build clean lint type-check help

help:
	@echo "🚀 Deals CRM - Next.js with Turbopack"
	@echo "====================================="
	@echo ""
	@echo "Available commands:"
	@echo "  setup        Setup project and install dependencies"
	@echo "  dev          Start development with Turbopack (fastest)"
	@echo "  dev-webpack  Start development with Webpack"
	@echo "  build        Build for production"
	@echo "  clean        Clean build artifacts"
	@echo "  lint         Run ESLint"
	@echo "  type-check   Run TypeScript checking"
	@echo ""

setup:
	@./scripts/setup.sh

dev:
	@./scripts/dev.sh

dev-webpack:
	@npm run dev:webpack

build:
	@npm run build

clean:
	@npm run clean

lint:
	@npm run lint

type-check:
	@npm run type-check