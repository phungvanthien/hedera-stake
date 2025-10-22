# 🔧 **KHẮC PHỤC VẤN ĐỀ KHÔNG TÌM ĐƯỢC TOKEN**

## ❌ **Vấn đề hiện tại:**
- Token selector không hiển thị danh sách token
- Loading spinner mãi không dừng
- Không tìm được VSTA token để add pool

## 🔍 **Nguyên nhân có thể:**
1. **GraphQL endpoint không khả dụng** - gây lỗi khi load token data
2. **Token loading logic** có vấn đề với network request
3. **Environment variables** chưa được load đúng

## ✅ **Giải pháp tạm thời:**

### **Cách 1: Thử các cách khác nhau để tìm VSTA**

1. **Search bằng symbol**: Thay vì nhập address, thử nhập `VSTA`
2. **Search bằng name**: Thử nhập `Vista Token`
3. **Clear search và load lại**: Xóa ô search, đợi danh sách load xong

### **Cách 2: Direct URL để add pool**

Thay vì dùng token selector, dùng direct URL:
```
http://localhost:3000/create/0x00000000000000000000000000000000006c5177/0x00000000000000000000000000000000004340cb
```

### **Cách 3: Refresh và retry**

1. **Refresh trang** (Ctrl+F5 hoặc Cmd+Shift+R)
2. **Đợi vài giây** để GraphQL timeout và fallback về local token list
3. **Thử lại** token selector

### **Cách 4: Browser Console Debug**

1. Mở **F12** → **Console**
2. Xem có lỗi nào không (thường là GraphQL errors)
3. Nếu có lỗi, reload trang

## 🔧 **Fix technical:**

### **Vấn đề chính:** 
`tokenDataList` trong `ModalSearchContent.tsx` không được load do GraphQL issues.

### **Token data sources:**
1. **GraphQL**: `GET_TOKENS_WHITELISTED` query
2. **Fallback**: `testnet.tokenlist.json` (local file)

### **VSTA Token info có sẵn:**
```json
{
  "chainId": 290,
  "address": "0x00000000000000000000000000000000006c5177",
  "name": "Vista Token", 
  "symbol": "VSTA",
  "decimals": 3
}
```

### **WHBAR Token info mới:**
```json
{
  "chainId": 290,
  "address": "0x00000000000000000000000000000000004340cb",
  "name": "Wrapped HBAR",
  "symbol": "WHBAR", 
  "decimals": 8
}
```

## 🚀 **Cách nhanh nhất để add VSTA/WHBAR pool:**

### **Option A: Direct URL**
```
http://localhost:3000/create/VSTA/WHBAR
```

### **Option B: Manual token entry**
1. Vào http://localhost:3000/create
2. Click vào Token A selector
3. Nhập address: `0x00000000000000000000000000000000006c5177` (VSTA)
4. Nếu không tìm thấy, click "Import Token"
5. Repeat cho Token B với WHBAR address: `0x00000000000000000000000000000000004340cb`

## 📋 **Kiểm tra environment:**

Đảm bảo các biến này đúng:
- `REACT_APP_VSTA_TOKEN_ADDRESS=0x00000000000000000000000000000000006c5177`
- `REACT_APP_WHBAR_ADDRESS=0x00000000000000000000000000000000004340cb`

## 🎯 **Expected behavior sau khi fix:**
- Token selector hiển thị danh sách tokens
- VSTA và WHBAR có trong danh sách
- Có thể search và select tokens
- Add liquidity thành công
