#!/bin/bash

echo "🚀 Setting up Deals CRM with Turbopack..."
echo "========================================"

# Check Node.js version
NODE_VERSION=$(node -v | cut -d'v' -f2 | cut -d'.' -f1)
if [ "$NODE_VERSION" -lt 18 ]; then
  echo "❌ Node.js 18+ required. Current: $(node -v)"
  exit 1
fi

echo "✅ Node.js version: $(node -v)"

# Install dependencies
echo "📦 Installing dependencies..."
npm install

# Setup environment
echo "⚙️  Setting up environment..."
if [ ! -f ".env.local" ]; then
  cp .env.local.example .env.local 2>/dev/null || echo "TURBOPACK=1" > .env.local
fi

# Make scripts executable
chmod +x scripts/*.sh

echo ""
echo "🎉 Setup complete!"
echo ""
echo "Available commands:"
echo "  npm run dev          - Start with Turbopack (fastest)"
echo "  npm run dev:webpack  - Start with Webpack"
echo "  npm run lint         - Run ESLint"
echo "  npm run type-check   - TypeScript check"
echo ""
echo "⚡ Ready to start: npm run dev"


