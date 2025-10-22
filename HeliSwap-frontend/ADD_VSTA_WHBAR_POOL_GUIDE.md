# 🎯 **HƯỚNG DẪN ADD POOL VSTA/WHBAR**

## 📋 **Thông tin cần thiết:**

- **VSTA Token**: `0x00000000000000000000000000000000006c5177` (Token ID: `0.0.7098743`)
- **WHBAR Token**: `0x00000000000000000000000000000000004340cb`
- **Router Contract**: `0x00000000000000000000000000000000006c516c`

## 🚀 **Cách 1: Thông qua Frontend (Khuyến nghị)**

### **Bước 1: Truy cập trang Add Liquidity**
1. Mở trình duyệt và truy cập: **http://localhost:3000/create**
2. Hoặc từ trang chủ: Click vào **"Add Liquidity"** hoặc **"Create"**

### **Bước 2: Chọn tokens**
1. Click vào **Token A** selector
2. Tìm và chọn **VSTA** (Vista Token)
3. Click vào **Token B** selector  
4. Tìm và chọn **WHBAR** (Wrapped HBAR)

### **Bước 3: Nhập số lượng**
1. Nhập số lượng VSTA bạn muốn cung cấp
2. Nhập số lượng WHBAR tương ứng (sẽ được tính tự động theo tỷ lệ)

### **Bước 4: Kết nối wallet và approve**
1. Click **"Connect wallet"** nếu chưa kết nối
2. Approve tokens nếu cần thiết
3. Click **"Add Liquidity"** hoặc **"Create Pool"**

## 🔧 **Cách 2: Trực tiếp qua URL**

### **Truy cập trực tiếp:**
```
http://localhost:3000/create/VSTA/WHBAR
```

## 🛠️ **Khắc phục lỗi có thể gặp:**

### **Lỗi "Cannot get pools":**
- Đây là lỗi tạm thời với GraphQL endpoint
- Không ảnh hưởng đến việc add liquidity
- Vẫn có thể tạo pool mới

### **Token không hiển thị:**
1. Kiểm tra token đã được thêm vào whitelist chưa
2. Kiểm tra user đã associate token chưa (với HTS tokens)

### **Lỗi association:**
- VSTA là HTS token, cần association với wallet
- Frontend sẽ tự động hướng dẫn association

## 📱 **Interface sử dụng:**

### **Trang Create có các chức năng:**
- **Token Selector**: Chọn VSTA và WHBAR
- **Balance Display**: Hiển thị số dư hiện tại
- **Price Display**: Tỷ giá giữa 2 tokens
- **Add Liquidity Button**: Thực hiện transaction

### **Sau khi add liquidity thành công:**
- Nhận **LP tokens** (Liquidity Provider tokens)
- LP tokens có thể được stake để nhận rewards
- Pool sẽ xuất hiện trong danh sách "All pools"

## 🎯 **Kiểm tra kết quả:**

1. **Vào trang Pools**: http://localhost:3000/pools
2. **Tìm VSTA/WHBAR pool** trong danh sách
3. **Kiểm tra TVL và volume** của pool

## ⚠️ **Lưu ý quan trọng:**

- **Lần đầu tạo pool**: Cần cung cấp liquidity cho cả 2 tokens
- **Tỷ giá ban đầu**: Sẽ quyết định giá của VSTA
- **Impermanent Loss**: Rủi ro khi cung cấp liquidity

## 🔄 **Workflow hoàn chỉnh:**

1. **Create Pool**: VSTA/WHBAR pool đầu tiên
2. **Add Liquidity**: Cung cấp VSTA và WHBAR
3. **Receive LP Tokens**: Nhận LP tokens đại diện cho share của bạn
4. **Stake LP Tokens**: Stake LP tokens trong Farms để nhận rewards
Router Information:
  EVM Address: 0x00000000000000000000000000000000006c516c
  Factory: 0x00000000000000000000000000000000006c6590
  Hedera Account ID: 0.0.7098748
  Token ID: 0.0.7098743