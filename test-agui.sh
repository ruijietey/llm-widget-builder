#!/bin/bash

echo "Testing AG-UI Backend..."
echo ""

# Test health endpoint
echo "1️⃣  Testing health check..."
curl -s http://localhost:3002/api/ag-ui/health | jq '.' || echo "❌ Server not running on port 3002"

echo ""
echo ""

# Test chat endpoint
echo "2️⃣  Testing chat endpoint (booking)..."
curl -s -X POST http://localhost:3002/api/ag-ui/chat \
  -H "Content-Type: application/json" \
  -d '{
    "message": "I want to book an appointment",
    "widgetId": "test-widget"
  }' | jq '.'

echo ""
echo ""

# Test chat endpoint
echo "3️⃣  Testing chat endpoint (products)..."
curl -s -X POST http://localhost:3002/api/ag-ui/chat \
  -H "Content-Type: application/json" \
  -d '{
    "message": "Show me your products",
    "widgetId": "test-widget"
  }' | jq '.'

echo ""
echo ""

echo "✅ Tests complete!"
echo ""
echo "If you see JSON responses above, the server is working correctly."
echo "If you see errors, make sure the server is running: npm run ag-ui"

