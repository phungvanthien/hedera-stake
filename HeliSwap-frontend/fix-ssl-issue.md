# 🔒 Khắc phục lỗi SSL Certificate

## ❌ Vấn đề gặp phải
```
Kết nối của bạn không phải là kết nối riêng tư
net::ERR_CERT_AUTHORITY_INVALID
```

## ✅ Giải pháp

### Cách 1: Chạy với HTTP (Khuyến nghị cho development)
```bash
./start-http.sh
```
Frontend sẽ chạy tại: **http://localhost:3000** (không có SSL)

### Cách 2: Bypass cảnh báo SSL trong Chrome/Edge
1. Truy cập: `https://localhost:3000`
2. Click vào **"Advanced"** (Nâng cao)
3. Click **"Proceed to localhost (unsafe)"** hoặc **"Tiếp tục đến localhost (không an toàn)"**

### Cách 3: Trust Certificate trong Chrome (macOS)
```bash
# Trust certificate trong Keychain Access
sudo security add-trusted-cert -d -r trustRoot -k /Library/Keychains/System.keychain .cert/cert.pem
```

## 🎯 Khuyến nghị

**Cho development**: Sử dụng `./start-http.sh` 
- Không có vấn đề SSL
- Nhanh hơn
- Dễ debug

**Cho production**: Sử dụng HTTPS với certificate hợp lệ
<｜tool▁calls▁begin｜><｜tool▁call▁begin｜>
read_file
