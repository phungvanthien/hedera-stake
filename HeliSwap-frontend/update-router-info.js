// Script để cập nhật thông tin Router
const fs = require('fs');
const path = require('path');

console.log('🔄 Updating Router Information...');
console.log('');

// 1. Cập nhật .env file
const envPath = path.join(__dirname, '.env');
if (fs.existsSync(envPath)) {
  let envContent = fs.readFileSync(envPath, 'utf8');
  
  // Thêm Router Account ID
  if (!envContent.includes('REACT_APP_ROUTER_ACCOUNT_ID')) {
    envContent += '\n# Router Account ID for approvals\nREACT_APP_ROUTER_ACCOUNT_ID=0.0.7098748\n';
    fs.writeFileSync(envPath, envContent);
    console.log('✅ Added Router Account ID to .env');
  } else {
    console.log('✅ Router Account ID already exists in .env');
  }
} else {
  console.log('❌ .env file not found');
}

// 2. Tạo file thông tin Router
const routerInfo = {
  "evmAddress": "0x00000000000000000000000000000000006c516c",
  "accountId": "0.0.7098748",
  "network": "testnet",
  "description": "HeliSwap Router Contract",
  "approvalInfo": {
    "vstaTokenId": "0.0.7098743",
    "userAccount": "0.0.6175751",
    "approvalAmount": "100000",
    "note": "Use Account ID (0.0.7098748) NOT EVM address for approvals"
  }
};

fs.writeFileSync(path.join(__dirname, 'router-info.json'), JSON.stringify(routerInfo, null, 2));
console.log('✅ Created router-info.json');

// 3. Tạo hướng dẫn approval
const approvalGuide = `
# VSTA Token Approval Guide - FIXED

## Problem
INVALID_ALLOWANCE_SPENDER_ID error when approving VSTA token.

## Root Cause
Using EVM address instead of Hedera Account ID.

## Solution
Use the correct Hedera Account ID for Router contract.

## Correct Information
- VSTA Token ID: 0.0.7098743
- Router Account ID: 0.0.7098748 (NOT the EVM address)
- User Account: 0.0.6175751
- Approval Amount: 100000 (or higher)

## Step-by-Step Instructions

### Step 1: Open HashPack Wallet
- Make sure you are connected to Hedera Testnet
- Ensure your account 0.0.6175751 is active

### Step 2: Find VSTA Token
- Look for "Vista Token" in your token list
- Token ID: 0.0.7098743
- Click on the token

### Step 3: Give Allowance
- Click "Give Allowance" button
- Account ID: 0.0.7098748 (NOT the EVM address)
- Amount: 100000 (or higher)
- Confirm transaction

## Common Mistakes to Avoid
- Don't use: 0x00000000000000000000000000000000006c516c
- Use instead: 0.0.7098748
- Make sure amount is sufficient
- Check token is associated with your account

## After Successful Approval
- VSTA token will be approved for Router contract
- You can now add liquidity with VSTA/WHBAR
- CONTRACT_REVERT_EXECUTED error should be resolved
- Go to http://localhost:3000/create to test

## Test Instructions
1. Complete VSTA token approval with correct Account ID
2. Go to http://localhost:3000/create
3. Select VSTA and WHBAR tokens
4. Enter amounts (minimum 0.001 each)
5. Try adding liquidity
6. Check browser console for detailed logs

## Expected Results
- No more INVALID_ALLOWANCE_SPENDER_ID errors
- No more CONTRACT_REVERT_EXECUTED errors
- Successful liquidity addition
- VSTA/WHBAR pool creation
- LP tokens received
`;

fs.writeFileSync(path.join(__dirname, 'VSTA_APPROVAL_GUIDE_FIXED.md'), approvalGuide);
console.log('✅ Created VSTA_APPROVAL_GUIDE_FIXED.md');

console.log('');
console.log('✅ Router information updated!');
console.log('');
console.log('📁 Files created/updated:');
console.log('  • .env - Added Router Account ID');
console.log('  • router-info.json - Router contract information');
console.log('  • VSTA_APPROVAL_GUIDE_FIXED.md - Fixed approval guide');
console.log('');
console.log('🎯 Key Information:');
console.log('  Router EVM Address: 0x00000000000000000000000000000000006c516c');
console.log('  Router Account ID: 0.0.7098748 (USE THIS FOR APPROVALS)');
console.log('  VSTA Token ID: 0.0.7098743');
console.log('  User Account: 0.0.6175751');
console.log('');
console.log('🛠️ Next Steps:');
console.log('  1. Use Account ID 0.0.7098748 for VSTA token approval');
console.log('  2. Set approval amount to 100000 or higher');
console.log('  3. Complete approval in HashPack wallet');
console.log('  4. Test adding liquidity at http://localhost:3000/create');
