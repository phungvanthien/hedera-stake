#!/bin/bash

echo "🔧 Khắc phục lỗi ERR_CONNECTION_REFUSED"
echo ""

# Kill any existing processes
echo "🛑 Dừng tất cả processes trên port 3000..."
lsof -ti:3000 | xargs kill -9 2>/dev/null || echo "Không có process nào trên port 3000"

# Wait
sleep 3

# Check if we're in the right directory
if [ ! -f "package.json" ]; then
    echo "❌ Không tìm thấy package.json. Đảm bảo bạn đang ở thư mục HeliSwap-frontend"
    exit 1
fi

# Check node_modules
if [ ! -d "node_modules" ]; then
    echo "📦 Cài đặt dependencies..."
    yarn install
fi

# Check react-scripts
if [ ! -f "node_modules/.bin/react-scripts" ]; then
    echo "❌ react-scripts không được tìm thấy. Đang cài đặt lại..."
    yarn install
fi

echo "✅ Môi trường đã sẵn sàng"
echo ""

# Verify configuration
echo "🔍 Verifying VSTA integration..."
node verify-integration.js

echo ""
echo "🚀 Khởi động frontend..."
echo "   URL: http://localhost:3000"
echo "   VSTA Token: 0x00000000000000000000000000000000006c5177"
echo ""

# Start with HTTP (no SSL issues)
yarn start:http
