#!/bin/bash

echo "🚀 Starting HeliSwap Frontend với HTTP (không SSL)..."
echo ""
echo "📋 Configuration:"
echo "   - VSTA Token: 0x00000000000000000000000000000000006c5177"
echo "   - Router: 0x00000000000000000000000000000000006c516c"  
echo "   - WHBAR: 0x66293531f18d183b6b36c6f2ccb7247452834749"
echo "   - Network: Hedera Testnet"
echo ""

# Check if .env exists
if [ ! -f .env ]; then
    echo "❌ .env file not found. Copying from .env.example..."
    cp .env.example .env
fi

# Check if node_modules exists
if [ ! -d "node_modules" ]; then
    echo "📦 Installing dependencies..."
    yarn install
fi

echo "✅ Starting development server với HTTP..."
echo "🌐 Frontend sẽ chạy tại: http://localhost:3000 (KHÔNG có SSL)"
echo ""
echo "🎯 VSTA Token features available:"
echo "   - Add liquidity at: http://localhost:3000/create"
echo "   - View farms at: http://localhost:3000/farms"
echo "   - Swap tokens at: http://localhost:3000/"
echo ""
echo "⚠️  Lưu ý: Một số wallet connectors có thể yêu cầu HTTPS"
echo "   Nếu gặp vấn đề, hãy thử Chrome và bypass SSL warning với HTTPS"
echo ""

# Start với HTTP thay vì HTTPS
echo "🔄 Khởi động frontend với yarn..."
yarn start:http
