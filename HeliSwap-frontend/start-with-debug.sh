#!/bin/bash

echo "🔍 Khởi động HeliSwap Frontend với debug mode để khắc phục lỗi trắng trang"
echo ""

# Kill any existing processes
echo "🛑 Dọn dẹp processes cũ..."
lsof -ti:3000 | xargs kill -9 2>/dev/null || echo "Port 3000 đã sạch"

# Check environment
echo "🔍 Kiểm tra environment variables..."
if [ ! -f .env ]; then
    echo "❌ File .env không tồn tại!"
    exit 1
fi

echo "✅ Environment variables:"
echo "   VSTA_TOKEN: $(grep REACT_APP_VSTA_TOKEN_ADDRESS .env | cut -d'=' -f2)"
echo "   ROUTER: $(grep REACT_APP_ROUTER_ADDRESS .env | cut -d'=' -f2)"
echo "   WHBAR: $(grep REACT_APP_WHBAR_ADDRESS .env | cut -d'=' -f2)"
echo ""

# Check if node_modules exists
if [ ! -d "node_modules" ]; then
    echo "📦 Cài đặt dependencies..."
    yarn install
fi

echo "🚀 Khởi động với debug mode..."
echo "   - Browser sẽ mở ở http://localhost:3000"
echo "   - Kiểm tra Console (F12) để xem lỗi"
echo "   - VSTA Token: $(grep REACT_APP_VSTA_TOKEN_ADDRESS .env | cut -d'=' -f2)"
echo ""

# Start with detailed logging
export GENERATE_SOURCEMAP=false
export BROWSER=default
export CI=false

# Start the development server
echo "🔄 Starting React development server..."
yarn start:http
