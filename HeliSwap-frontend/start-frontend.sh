#!/bin/bash

echo "🚀 Starting HeliSwap Frontend với VSTA Token integration..."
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

# Check if SSL certificates exist
if [ ! -f .cert/cert.pem ] || [ ! -f .cert/key.pem ]; then
    echo "❌ SSL certificates not found. Creating..."
    mkdir -p .cert
    openssl req -x509 -newkey rsa:4096 -keyout .cert/key.pem -out .cert/cert.pem -days 365 -nodes -subj "/C=US/ST=State/L=City/O=Organization/CN=localhost"
fi

# Check if node_modules exists
if [ ! -d "node_modules" ]; then
    echo "📦 Installing dependencies..."
    yarn install
fi

echo "✅ Starting development server..."
echo "🌐 Frontend will be available at: https://localhost:3000"
echo ""
echo "🎯 VSTA Token features available:"
echo "   - Add liquidity at: https://localhost:3000/create"
echo "   - View farms at: https://localhost:3000/farms"
echo "   - Swap tokens at: https://localhost:3000/"
echo ""

yarn start
