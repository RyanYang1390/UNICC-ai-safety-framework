#!/bin/bash
echo "🚀 Starting UN AI Safety Testing Framework..."
echo ""
echo "📁 Current directory: $(pwd)"
echo ""
echo "⚙️  Checking dependencies..."
if [ ! -d "node_modules" ]; then
    echo "📦 Installing dependencies..."
    npm install
fi
echo ""
echo "🔥 Starting development server..."
echo "📍 Server will be available at: http://localhost:5000"
echo ""
echo "Press Ctrl+C to stop the server"
echo ""
npm run dev
