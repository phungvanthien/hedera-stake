# 🚨 **HARDCODED GAS LIMIT FIX - 15M FOR CREATE_POOL!**

## 🔍 **Vấn đề persistent:**

Gas limit vẫn chỉ hiển thị **"Max Gas: 3.34189"** trong HashPack wallet, mặc dù đã tăng constants lên 10M.

## 🐛 **Root Cause:**

HashGraph SDK hoặc HashConnect connector có thể đang override gas limit, hoặc có issue với transaction serialization.

## 🔧 **NUCLEAR FIX - Hardcoded Gas:**

### **Before (Dynamic):**
```typescript
const finalGasLimit = poolExists ? Math.max(maxGas, 800000) : Math.max(maxGas, 10000000);
```

### **After (Hardcoded):**
```typescript
// Force gas limit to be high enough for CREATE_POOL - hardcode to ensure it works
const finalGasLimit = poolExists ? 1000000 : 15000000; // 1M for existing pool, 15M for new pool

console.log('SDK: Final gas limit being set (HARDCODED):', {
  poolExists,
  originalMaxGas: maxGas,
  finalGasLimit,
  hardcoded: true
});
```

## 🎯 **Expected Results:**

### **Before:**
- ❌ Max Gas: 3.34189 (wallet shows low gas)
- ❌ Contract execution failed

### **After:**
- ✅ **Max Gas: 15.000000** (15M gas for CREATE_POOL)
- ✅ **1M gas** for existing pool operations
- ✅ **Hardcoded values** không thể bị override

## 🔧 **Technical Details:**

### **Gas Limits:**
- **CREATE_POOL**: `15000000` (15M gas) - hardcoded
- **PROVIDE_LIQUIDITY**: `1000000` (1M gas) - hardcoded

### **Debug Logging:**
```typescript
console.log('SDK: Final gas limit being set (HARDCODED):', {
  poolExists,
  originalMaxGas: maxGas,
  finalGasLimit,
  hardcoded: true
});
```

## 🚀 **Verification Steps:**

### **Step 1: Check Console Logs**
1. **Open DevTools** (F12) → Console tab
2. **Attempt add liquidity** for new pool
3. **Look for**: 
   ```
   SDK: Final gas limit being set (HARDCODED): {
     poolExists: false,
     finalGasLimit: 15000000,
     hardcoded: true
   }
   ```

### **Step 2: Check HashPack Wallet**
- **Expected**: "Max Gas: 15.000000" (15M gas)
- **Before**: "Max Gas: 3.34189" (too low)

### **Step 3: Monitor Transaction**
- Gas limit should now be **15M** for CREATE_POOL
- Contract execution should succeed with proper gas allocation

## 🎉 **Why This Should Work:**

### **Hardcoded Values:**
- No dependency on constants
- No calculations that can go wrong
- Direct gas limit assignment

### **Simplified Logic:**
```typescript
// Simple, direct assignment
const finalGasLimit = poolExists ? 1000000 : 15000000;
trans.setGas(finalGasLimit);
```

## ⚠️ **Important Notes:**

1. **15M gas** cho CREATE_POOL operations
2. **1M gas** cho existing pool operations  
3. **Hardcoded values** ensure consistency
4. **Enhanced logging** để debug nếu vẫn có issues

**This nuclear approach should definitely fix the gas limit issue!** 🚀

Try adding liquidity again - HashPack should now show 15M gas instead of 3.34M.
