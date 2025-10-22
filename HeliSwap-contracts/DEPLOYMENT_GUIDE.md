# 🚀 Hướng dẫn Deploy HeliSwap lên Hedera Testnet

## Bước 1: Tạo tài khoản Hedera Testnet
1. Truy cập https://portal.hedera.com
2. Tạo tài khoản testnet mới hoặc sử dụng tài khoản có sẵn
3. Lưu lại:
   - Account ID (ví dụ: 0.0.123456)
   - Private Key (ECDSA format với prefix 0x)

## Bước 2: Tạo file .env
Copy file .env.example thành .env và cập nhật thông tin:

```bash
cp .env.example .env
```

Sau đó chỉnh sửa file .env với thông tin của bạn:

```env
# Hedera Testnet Configuration
HEDERA_ACCOUNT_ID=0.0.YOUR_ACTUAL_ACCOUNT_ID
HEDERA_PRIVATE_KEY=0xYOUR_ACTUAL_PRIVATE_KEY

# WHBAR Contract Address on Testnet 
# Sử dụng địa chỉ có sẵn: 0x0000000000000000000000000000000000001c3D
WHBAR_ADDRESS=0x0000000000000000000000000000000000001c3D

# Fee Setter Address (có thể là account của bạn)
FEE_TO_SETTER=0xYOUR_FEE_SETTER_ADDRESS
```

## Bước 3: Deploy Contracts

Sau khi đã setup .env, chạy lệnh deploy:

```bash
npm run deploy:testnet
```

Hoặc sử dụng lệnh gốc:

```bash
npx hardhat run scripts/deploy-testnet.ts --network testnet
```

## Bước 4: Lưu địa chỉ contracts

Sau khi deploy thành công, thông tin sẽ được lưu trong file `deployment-addresses.json`

## Lưu ý quan trọng:
- Đảm bảo tài khoản Hedera của bạn có đủ HBAR để thanh toán gas fees
- Private key phải ở định dạng ECDSA với prefix 0x
- FEE_TO_SETTER có thể là địa chỉ account của bạn
