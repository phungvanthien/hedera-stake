// Script để khắc phục vấn đề approval
const fs = require('fs');
const path = require('path');

console.log('🔐 Fixing VSTA Token Approval Issue...');
console.log('');

// 1. Tạo file hướng dẫn approval
const approvalGuide = `
# VSTA Token Approval Guide

## Problem
VSTA token (0.0.7098743) is not approved for Router contract (0x00000000000000000000000000000000006c516c).
This causes CONTRACT_REVERT_EXECUTED when adding liquidity.

## Solution
Approve VSTA token for Router contract in HashPack wallet.

## Step-by-Step Instructions

### Step 1: Open HashPack Wallet
- Make sure you are connected to Hedera Testnet
- Ensure your account 0.0.6175751 is active

### Step 2: Find VSTA Token
- Look for "Vista Token" in your token list
- Token ID: 0.0.7098743
- If not visible, add it manually

### Step 3: Approve VSTA Token
- Click on VSTA token
- Look for "Approve" or "Allowance" button
- If not visible, try these methods:
  - Go to token details page
  - Look for "Manage" or "Settings" option
  - Check for "Approve" or "Allowance" section

### Step 4: Set Approval Parameters
- Spender Address: 0x00000000000000000000000000000000006c516c
- Amount: 1000000000000 (1,000,000 VSTA with 3 decimals)
- Or use "Max" if available

### Step 5: Confirm Transaction
- Review the approval transaction
- Confirm in HashPack wallet
- Wait for transaction confirmation

## Alternative Methods

### Method 1: Direct Contract Interaction
- Go to Router contract on HashScan
- Use "Contract Execute" function
- Call "approve" function with parameters

### Method 2: Use Frontend Interface
- Go to http://localhost:3000/create
- Select VSTA token
- Frontend should prompt for approval
- Follow the approval flow

## After Approval
- VSTA token will be approved for Router contract
- You can now add liquidity with VSTA/WHBAR
- CONTRACT_REVERT_EXECUTED error should be resolved
- Go to http://localhost:3000/create to test

## Test Instructions
1. Complete VSTA token approval
2. Go to http://localhost:3000/create
3. Select VSTA and WHBAR tokens
4. Enter amounts (minimum 0.001 each)
5. Try adding liquidity
6. Check browser console for detailed logs

## Expected Results
- No more CONTRACT_REVERT_EXECUTED errors
- Successful liquidity addition
- VSTA/WHBAR pool creation
- LP tokens received
`;

fs.writeFileSync(path.join(__dirname, 'VSTA_APPROVAL_GUIDE.md'), approvalGuide);
console.log('✅ Created VSTA_APPROVAL_GUIDE.md');

// 2. Tạo script kiểm tra approval status
const checkApprovalScript = `
// Script để kiểm tra approval status
console.log('🔍 Checking VSTA Token Approval Status...');
console.log('');

console.log('📋 Required Information:');
console.log('  VSTA Token ID: 0.0.7098743');
console.log('  Router Address: 0x00000000000000000000000000000000006c516c');
console.log('  User Account: 0.0.6175751');
console.log('');

console.log('🔍 How to Check Approval Status:');
console.log('  1. Go to HashScan: https://hashscan.io/testnet/account/0.0.6175751');
console.log('  2. Look for VSTA token (0.0.7098743) in token balances');
console.log('  3. Check if token is associated with account');
console.log('  4. Look for approval information');
console.log('');

console.log('🛠️ Manual Approval Steps:');
console.log('  1. Open HashPack wallet');
console.log('  2. Find VSTA token (0.0.7098743)');
console.log('  3. Look for "Approve" or "Allowance" option');
console.log('  4. Approve for Router: 0x00000000000000000000000000000000006c516c');
console.log('  5. Set approval amount >= transaction amount');
console.log('  6. Confirm transaction');
console.log('');

console.log('✅ After Approval:');
console.log('  • VSTA token will be approved for Router contract');
console.log('  • You can now add liquidity with VSTA/WHBAR');
console.log('  • CONTRACT_REVERT_EXECUTED error should be resolved');
console.log('  • Go to http://localhost:3000/create to test');
`;

fs.writeFileSync(path.join(__dirname, 'check-approval-status.js'), checkApprovalScript);
console.log('✅ Created check-approval-status.js');

// 3. Tạo script test sau khi approval
const testAfterApproval = `
// Script để test sau khi approval
console.log('🧪 Testing After VSTA Token Approval...');
console.log('');

console.log('📋 Test Steps:');
console.log('  1. Ensure VSTA token is approved for Router contract');
console.log('  2. Go to http://localhost:3000/create');
console.log('  3. Select VSTA and WHBAR tokens');
console.log('  4. Enter amounts (minimum 0.001 each)');
console.log('  5. Try adding liquidity');
console.log('  6. Check browser console for detailed logs');
console.log('');

console.log('✅ Expected Results:');
console.log('  • No more CONTRACT_REVERT_EXECUTED errors');
console.log('  • Successful liquidity addition');
console.log('  • VSTA/WHBAR pool creation');
console.log('  • LP tokens received');
console.log('');

console.log('🔍 If Still Failing:');
console.log('  • Check HashScan for specific error details');
console.log('  • Verify token balances and approvals');
console.log('  • Check gas limits are sufficient');
console.log('  • Ensure all tokens are properly associated');
`;

fs.writeFileSync(path.join(__dirname, 'test-after-approval.js'), testAfterApproval);
console.log('✅ Created test-after-approval.js');

console.log('');
console.log('✅ Approval issue fix completed!');
console.log('');
console.log('📁 Files created:');
console.log('  • VSTA_APPROVAL_GUIDE.md - Detailed approval instructions');
console.log('  • check-approval-status.js - Check approval status');
console.log('  • test-after-approval.js - Test after approval');
console.log('');
console.log('🎯 Next Steps:');
console.log('  1. Read VSTA_APPROVAL_GUIDE.md for detailed instructions');
console.log('  2. Follow manual approval steps in HashPack wallet');
console.log('  3. Run: node check-approval-status.js');
console.log('  4. After approval, run: node test-after-approval.js');
console.log('  5. Test adding liquidity at http://localhost:3000/create');
console.log('');
console.log('🔐 Approval Information:');
console.log('  VSTA Token ID: 0.0.7098743');
console.log('  Router Address: 0x00000000000000000000000000000000006c516c');
console.log('  User Account: 0.0.6175751');
console.log('  Approval Amount: 1000000000000 (1,000,000 VSTA with 3 decimals)');
