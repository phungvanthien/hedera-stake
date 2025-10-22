# 🚀 HeliSwap Frontend Integration Guide với VSTA Token

## 📋 Tổng quan

Frontend đã được tích hợp với:
- ✅ **VSTA Token**: `0x00000000000000000000000000000000006c5177` (Token ID: `0.0.7098743`)
- ✅ **Updated Router**: `0x00000000000000000000000000000000006c516c`
- ✅ **Updated WHBAR**: `0x00000000000000000000000000000000004340cb`

## 🔧 Cấu hình đã hoàn thành

### 1. Environment Variables (.env)
```bash
# Updated Contract Addresses (từ deployment của chúng ta)
REACT_APP_ROUTER_ADDRESS=0x00000000000000000000000000000000006c516c
REACT_APP_WHBAR_ADDRESS=0x00000000000000000000000000000000004340cb

# VSTA Token Information
REACT_APP_VSTA_TOKEN_ADDRESS=0x00000000000000000000000000000000006c5177
REACT_APP_VSTA_TOKEN_ID=0.0.7098743
```

### 2. Token List (testnet.tokenlist.json)
```json
{
  "chainId": 290,
  "address": "0x00000000000000000000000000000000006c5177",
  "name": "Vista Token",
  "symbol": "VSTA", 
  "decimals": 3
}
```

### 3. SSL Certificate
- ✅ Certificate đã được tạo tại `.cert/cert.pem` và `.cert/key.pem`
- ✅ Frontend có thể chạy với HTTPS

## 🎯 Workflow sử dụng VSTA Token

### Bước 1: Add Liquidity với VSTA
1. Truy cập `/create` 
2. Chọn VSTA token từ danh sách
3. Chọn WHBAR làm token pair
4. Nhập số lượng và add liquidity
5. Nhận VSTA-WHBAR LP tokens

### Bước 2: Stake LP Tokens
1. Truy cập `/farms`
2. Tìm farm campaign phù hợp với VSTA-WHBAR LP
3. Stake LP tokens để nhận rewards

## 🚀 Chạy Frontend

### Cài đặt Dependencies
```bash
yarn install
```

### Chạy Development Server
```bash
yarn start
```

Frontend sẽ chạy tại: `https://localhost:3000`

## 📱 Tính năng có sẵn

- ✅ **Swap**: `/` - Trao đổi tokens
- ✅ **Pools**: `/pools` - Quản lý pools và liquidity
- ✅ **Farms**: `/farms` - Staking và yield farming  
- ✅ **Create**: `/create` - Tạo pool và add liquidity

## ⚠️ Lưu ý quan trọng

1. **HTS Token Association**: VSTA là HTS token, cần associate trước khi sử dụng
2. **Wallet Connection**: Sử dụng HashPack wallet để kết nối
3. **Testnet**: Tất cả contracts đã deploy trên Hedera testnet

## 🔗 Links quan trọng

- VSTA Token Address: `0x00000000000000000000000000000000006c5177`
- VSTA Token ID: `0.0.7098743`
- Router Contract: `0x00000000000000000000000000000000006c516c`
- WHBAR Contract: `0x00000000000000000000000000000000004340cb`
