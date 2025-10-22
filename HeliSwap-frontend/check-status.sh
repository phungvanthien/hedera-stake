#!/bin/bash

echo "🔍 Kiểm tra trạng thái HeliSwap Frontend với VSTA Integration"
echo ""

# Check if we're in the right directory
if [ ! -f "package.json" ]; then
    echo "❌ Không tìm thấy package.json"
    echo "   Hãy chạy: cd HeliSwap-frontend"
    exit 1
fi

echo "✅ Đang ở đúng thư mục: $(pwd)"
echo ""

# Check if port 3000 is in use
PORT_CHECK=$(lsof -ti:3000 2>/dev/null)
if [ -n "$PORT_CHECK" ]; then
    echo "✅ Port 3000 đang được sử dụng bởi process: $PORT_CHECK"
else
    echo "⚠️  Port 3000 không có process nào"
fi

# Check if frontend is responding
echo ""
echo "🔗 Kiểm tra kết nối..."
HTTP_STATUS=$(curl -s -o /dev/null -w "%{http_code}" http://localhost:3000 2>/dev/null)

if [ "$HTTP_STATUS" = "200" ]; then
    echo "✅ Frontend đang hoạt động! HTTP Status: $HTTP_STATUS"
    echo ""
    echo "🌐 Truy cập tại: http://localhost:3000"
    echo "🎯 VSTA Token features:"
    echo "   - Add Liquidity: http://localhost:3000/create"
    echo "   - Farms: http://localhost:3000/farms"
    echo "   - Swap: http://localhost:3000/"
elif [ -n "$HTTP_STATUS" ]; then
    echo "⚠️  Frontend phản hồi với status: $HTTP_STATUS"
else
    echo "❌ Frontend chưa khởi động hoặc không phản hồi"
    echo ""
    echo "🔧 Hãy chạy: ./fix-connection-refused.sh"
fi

echo ""

# Check processes
echo "📋 Processes đang chạy:"
ps aux | grep -E "(react-scripts|yarn.*start)" | grep -v grep | head -3
