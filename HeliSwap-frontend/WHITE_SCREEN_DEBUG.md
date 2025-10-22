# 🔍 Khắc phục lỗi Trang Trắng (White Screen)

## ❌ Vấn đề gặp phải
Frontend khởi động nhưng hiển thị trang trắng thay vì giao diện HeliSwap.

## 🔍 Nguyên nhân có thể

### 1. GraphQL Endpoint không khả dụng
- **Endpoint**: `https://api-testnet.heliswap.io/query`
- **Kiểm tra**: Endpoint có thể đang down hoặc không phản hồi

### 2. Environment Variables thiếu
- Thiếu các biến môi trường cần thiết
- Cấu hình sai contract addresses

### 3. JavaScript Errors
- Lỗi trong React components
- Lỗi kết nối với smart contracts

## ✅ Cách khắc phục

### Bước 1: Kiểm tra Console Browser
1. Mở http://localhost:3000
2. Nhấn **F12** để mở Developer Tools
3. Vào tab **Console** để xem lỗi JavaScript

### Bước 2: Các lỗi thường gặp
```javascript
// Lỗi GraphQL
Error: Network error: Failed to fetch

// Lỗi Environment
Error: REACT_APP_ROUTER_ADDRESS is not defined

// Lỗi Contract
Error: Contract not found at address
```

### Bước 3: Khởi động với Debug Mode
```bash
cd HeliSwap-frontend
./start-with-debug.sh
```

### Bước 4: Kiểm tra Network Tab
1. F12 → Network tab
2. Reload trang
3. Xem các request bị fail (màu đỏ)

## 🔧 Script Debug có sẵn

### `start-with-debug.sh`
- Khởi động với detailed logging
- Kiểm tra environment variables
- Bypass một số lỗi không quan trọng

### `debug-whitescreen.js`
- Kiểm tra cấu hình
- Verify environment variables

## 🎯 VSTA Token Integration

Nếu trang trắng do VSTA token integration, kiểm tra:
1. VSTA Token address: `0x00000000000000000000000000000000006c5177`
2. Router address: `0x00000000000000000000000000000000006c516c`
3. Token đã được thêm vào token list

## 🚀 Khởi động an toàn

```bash
# Clean start
cd HeliSwap-frontend
lsof -ti:3000 | xargs kill -9 2>/dev/null
./start-with-debug.sh
```

## 📱 Test sau khi khắc phục

1. **Homepage**: http://localhost:3000/ - Phải hiển thị Swap interface
2. **Add Liquidity**: http://localhost:3000/create - Phải có VSTA token trong danh sách
3. **Console**: Không có lỗi JavaScript đỏ

## ⚠️ Lưu ý

- Lỗi trắng trang thường do JavaScript errors
- GraphQL endpoint có thể không khả dụng tạm thời
- VSTA token integration đã được cấu hình đúng
