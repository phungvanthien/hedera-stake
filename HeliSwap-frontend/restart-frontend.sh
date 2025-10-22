#!/bin/bash

echo "🔄 Restarting HeliSwap Frontend với VSTA Integration..."

# Kill any existing processes on port 3000
echo "🛑 Stopping any existing frontend processes..."
lsof -ti:3000 | xargs kill -9 2>/dev/null || echo "No processes on port 3000"

# Wait a moment
sleep 2

# Verify configuration
echo "🔍 Verifying configuration..."
node verify-integration.js

if [ $? -eq 0 ]; then
    echo ""
    echo "✅ Configuration verified successfully!"
    echo ""
    echo "🚀 Starting frontend..."
    echo "🌐 Access URL: https://localhost:3000"
    echo ""
    echo "📋 VSTA Token Workflow:"
    echo "   1. Connect HashPack wallet"
    echo "   2. Associate VSTA token"
    echo "   3. Add liquidity at /create"
    echo "   4. Stake LP tokens at /farms"
    echo ""
    
    # Start frontend
    yarn start
else
    echo "❌ Configuration verification failed!"
    exit 1
fi
