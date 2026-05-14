#!/bin/bash

echo "🚀 Starting MicroShop 2.0..."
echo ""

# Iniciar backend
echo "📦 Starting Backend on http://localhost:3000..."
cd backend
npm run dev &
BACKEND_PID=$!

sleep 3

# Iniciar frontend
echo "🎨 Starting Frontend on http://localhost:5173..."
cd ../frontend
npm run dev &
FRONTEND_PID=$!

echo ""
echo "✅ Servers running!"
echo "🌐 Frontend: http://localhost:5173"
echo "🔌 Backend:  http://localhost:3000/health"
echo ""
echo "Press Ctrl+C to stop"

wait