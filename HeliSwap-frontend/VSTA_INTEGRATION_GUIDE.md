# 🎯 Hướng dẫn sử dụng Frontend với VSTA Token

## 🚀 Frontend đã được deploy tại: **https://localhost:3000**

### 📋 Thông tin Contracts & Token

| Component | Address | Description |
|-----------|---------|-------------|
| **VSTA Token** | `0x00000000000000000000000000000000006c5177` | Vista Token (3 decimals, 100k max supply) |
| **Token ID** | `0.0.7098743` | Hedera Token Service ID |
| **Router** | `0x00000000000000000000000000000000006c516c` | HeliSwap Router Contract |
| **WHBAR** | `0x00000000000000000000000000000000004340cb` | Wrapped HBAR |
| **Network** | Hedera Testnet | Chain ID: 290 |

## 🎯 Workflow sử dụng VSTA Token

### Bước 1: Kết nối Wallet
1. Truy cập https://localhost:3000
2. Click "Connect Wallet" 
3. Chọn HashPack wallet
4. Approve connection

### Bước 2: Associate VSTA Token (Quan trọng!)
Vì VSTA là HTS token, bạn cần associate trước khi sử dụng:
1. Vào trang **Add Liquidity** (`/create`)
2. Khi chọn VSTA token, hệ thống sẽ hiện button "Associate VSTA"
3. Click để associate token với account

### Bước 3: Add Liquidity với VSTA
1. Truy cập `/create`
2. **Token A**: Chọn VSTA từ danh sách
3. **Token B**: Chọn WHBAR 
4. Nhập số lượng muốn add liquidity
5. Click "Create" hoặc "Provide" (nếu pool đã tồn tại)
6. Approve tokens nếu cần
7. Confirm transaction

**Kết quả**: Bạn sẽ nhận được VSTA-WHBAR LP tokens

### Bước 4: Stake LP Tokens
1. Truy cập `/farms`
2. Tìm farm campaign phù hợp với VSTA-WHBAR LP
3. Click vào farm để xem chi tiết
4. Tab **Stake**: Nhập số lượng LP tokens muốn stake
5. Approve LP tokens cho farm contract
6. Click "Stake" và confirm

## 🔧 Troubleshooting

### VSTA Token không hiển thị
- **Nguyên nhân**: Chưa associate token
- **Giải pháp**: Associate VSTA token theo Bước 2

### Không thể Add Liquidity
- **Kiểm tra**: 
  - Đã associate VSTA token chưa?
  - Đủ balance không?
  - Đã approve tokens chưa?

### Farm không hiển thị VSTA-WHBAR pair
- **Nguyên nhân**: Farm campaign chưa được tạo cho pair này
- **Giải pháp**: Cần deploy farm campaign từ HeliSwap-yield-farming

## 📱 Test với VSTA Token

### 1. Test Swap
- URL: `https://localhost:3000/`
- Test swap VSTA ↔ WHBAR hoặc các tokens khác

### 2. Test Add Liquidity  
- URL: `https://localhost:3000/create`
- Test tạo VSTA/WHBAR pool và add liquidity

### 3. Test Farms
- URL: `https://localhost:3000/farms`
- Xem các farm campaigns có sẵn (cần deploy farm cho VSTA-WHBAR LP)

## ⚠️ Lưu ý quan trọng

1. **HTS Token**: VSTA là Hedera Token Service token, cần associate trước khi sử dụng
2. **Testnet**: Tất cả transactions trên Hedera Testnet
3. **Gas Fees**: Cần đủ HBAR để trả gas fees
4. **Wallet**: Sử dụng HashPack wallet là tối ưu nhất

## 🎉 Kết quả mong đợi

Sau khi hoàn thành workflow, bạn sẽ có:
- ✅ VSTA token trong wallet
- ✅ VSTA-WHBAR LP tokens từ việc add liquidity  
- ✅ Staked LP tokens trong farm để nhận rewards
- ✅ Có thể harvest rewards theo thời gian
