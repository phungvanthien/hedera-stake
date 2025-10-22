# 🔗 Manual VSTA-Router Association Steps

## 📋 Information Required

### Contract Details:
- **New Router Address**: `0x00000000000000000000000000000000006c6592`
- **Router Account ID**: `0.0.7098748` (converted from EVM address)
- **VSTA Token ID**: `0.0.7098743`
- **VSTA Token Address**: `0x00000000000000000000000000000000006c5177`
- **User Account**: `0.0.6175751`

## 🛠️ Method 1: Using HashPack Wallet

### Step 1: Open HashPack Wallet
1. Open HashPack wallet in your browser
2. Make sure you're connected to **Hedera Testnet**
3. Ensure your account `0.0.6175751` is active

### Step 2: Find VSTA Token
1. Look for "Vista Token" in your token list
2. Token ID: `0.0.7098743`
3. If not visible, add it manually:
   - Go to Settings > Tokens
   - Add Token: `0.0.7098743`

### Step 3: Associate VSTA with Router
1. Click on VSTA token
2. Look for **"Associate"** or **"Add Token"** option
3. If not visible, try these methods:
   - Go to token details page
   - Look for "Manage" or "Settings" option
   - Check for "Associate" or "Add Token" section

### Step 4: Set Association Parameters
- **Account ID**: `0.0.7098748` (Router Account ID)
- **Token ID**: `0.0.7098743` (VSTA Token ID)
- **Confirm transaction**

## 🛠️ Method 2: Using HashScan Explorer

### Step 1: Access Router Contract
1. Go to: https://hashscan.io/testnet/account/0.0.7098748
2. Look for "Contract Execute" or "Interact" section

### Step 2: Execute Association
1. Find "Token Associate" or similar function
2. Enter VSTA Token ID: `0.0.7098743`
3. Execute transaction
4. Confirm in wallet

## 🛠️ Method 3: Using Hedera SDK (Advanced)

### Step 1: Create Association Script
```javascript
import { Client, TokenAssociateTransaction, PrivateKey, AccountId, TokenId } from "@hashgraph/sdk";

const client = Client.forTestnet();
const operatorId = AccountId.fromString("0.0.6175751");
const operatorKey = PrivateKey.fromString("YOUR_PRIVATE_KEY");
client.setOperator(operatorId, operatorKey);

const routerAccountId = AccountId.fromString("0.0.7098748");
const vstaTokenId = TokenId.fromString("0.0.7098743");

const associateTx = new TokenAssociateTransaction()
  .setAccountId(routerAccountId)
  .setTokenIds([vstaTokenId]);

const response = await associateTx.execute(client);
const receipt = await response.getReceipt(client);
console.log("Association status:", receipt.status.toString());
```

## 🔍 Verification Steps

### Step 1: Check Router Association
1. Go to: https://hashscan.io/testnet/account/0.0.7098748
2. Look for VSTA token (`0.0.7098743`) in token list
3. If found, association is successful

### Step 2: Check User Association
1. Go to: https://hashscan.io/testnet/account/0.0.6175751
2. Verify VSTA token (`0.0.7098743`) is associated
3. Check token balance > 0

## 🧪 Testing After Association

### Step 1: Restart Frontend
```bash
cd HeliSwap-frontend
pkill -f "react-scripts"
yarn start:http
```

### Step 2: Test Adding Liquidity
1. Go to: http://localhost:3000/create
2. Select VSTA and WHBAR tokens
3. Enter amounts (minimum 0.001 each)
4. Try adding liquidity
5. Check browser console for detailed logs

### Step 3: Expected Results
- ✅ No more `[object Object]` errors
- ✅ Successful liquidity addition
- ✅ VSTA/WHBAR pool creation
- ✅ LP tokens received

## ❌ Troubleshooting

### If Association Fails:
1. **Check account permissions** - You need to be the contract owner
2. **Verify token exists** - Make sure VSTA token is valid
3. **Check network** - Ensure you're on Hedera Testnet
4. **Try different method** - Use HashScan if wallet doesn't work

### If Still Getting Errors:
1. **Check Router contract state** - Verify it's active
2. **Check token balances** - Ensure sufficient VSTA tokens
3. **Check approvals** - VSTA token must be approved for Router
4. **Check gas limits** - Ensure sufficient gas for operations

## 📞 Support

If you encounter issues:
1. Check browser console for detailed error logs
2. Verify all contract addresses are correct
3. Ensure all tokens are properly associated
4. Check transaction status on HashScan

## 🎯 Success Criteria

After successful association:
- Router contract shows VSTA token in its token list
- User can add liquidity with VSTA/WHBAR pair
- No more contract execution errors
- Successful pool creation and LP token minting
