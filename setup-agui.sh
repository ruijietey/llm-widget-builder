#!/bin/bash

echo "╔═══════════════════════════════════════╗"
echo "║   AG-UI Backend Setup                 ║"
echo "╚═══════════════════════════════════════╝"
echo ""

# Check if .env exists
if [ ! -f "server/.env" ]; then
  echo "📄 Creating .env file from template..."
  cp server/.env.example server/.env 2>/dev/null || echo "# AG-UI Configuration
OPENAI_API_KEY=your-openai-api-key-here
PORT=3002
NODE_ENV=development" > server/.env
  echo "✅ Created server/.env"
  echo ""
  echo "⚠️  Important: Edit server/.env and add your OPENAI_API_KEY"
  echo "   (Only needed for ag-ui-openai.js)"
else
  echo "✅ .env file already exists"
fi

echo ""
echo "Available servers:"
echo ""
echo "1️⃣  Rule-Based Server (No API key required)"
echo "   Start: npm run ag-ui"
echo "   URL:   http://localhost:3002"
echo "   Best for: Testing and demos"
echo ""
echo "2️⃣  AI-Powered Server (OpenAI API key required)"
echo "   Start: npm run ag-ui:openai"
echo "   URL:   http://localhost:3003"
echo "   Best for: Production with real AI"
echo ""
echo "3️⃣  Full Stack (All servers)"
echo "   Start: npm run dev:full"
echo "   Runs: Widget builder + AG-UI backend"
echo ""
echo "📚 Documentation: server/README-AGUI.md"
echo ""
echo "Ready to start! Run: npm run ag-ui"

