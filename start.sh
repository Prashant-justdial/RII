#!/bin/bash
# ── Reference Image Intelligence — Startup Script ─────────────────────────────
set -e

ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
export PATH="$HOME/.local/bin:$PATH"

echo ""
echo "🧠 Reference Image Intelligence"
echo "════════════════════════════════"
echo ""

# Check for API key
if [ -z "$ANTHROPIC_API_KEY" ]; then
  if [ -f "$ROOT/backend/.env" ]; then
    export $(grep -v '^#' "$ROOT/backend/.env" | xargs) 2>/dev/null
  fi
fi

if [ -z "$ANTHROPIC_API_KEY" ] || [ "$ANTHROPIC_API_KEY" = "your_api_key_here" ]; then
  echo "⚠️  ANTHROPIC_API_KEY is not set!"
  echo "   Edit backend/.env and add your key, then run this script again."
  echo ""
  exit 1
fi

echo "✓ API key found"

# Start backend in background
echo "▶ Starting backend (port 3001)…"
cd "$ROOT/backend"
node "$(which npm)" run dev &
BACKEND_PID=$!
echo "  PID: $BACKEND_PID"

# Wait for backend
sleep 2

# Start frontend
echo ""
echo "▶ Starting frontend (port 3000)…"
cd "$ROOT/frontend"
node "$(which npm)" run dev &
FRONTEND_PID=$!
echo "  PID: $FRONTEND_PID"

echo ""
echo "════════════════════════════════"
echo "  Frontend → http://localhost:3000"
echo "  Backend  → http://localhost:3001"
echo "════════════════════════════════"
echo ""
echo "Press Ctrl+C to stop both servers."

# Wait for both
wait $BACKEND_PID $FRONTEND_PID
