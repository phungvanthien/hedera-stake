// Script để kiểm tra association status
const fs = require('fs');
const path = require('path');

console.log('🔍 Checking VSTA-Router Association Status...');
console.log('');

// Contract information
const contractInfo = {
  routerAddress: "0x00000000000000000000000000000000006c6592",
  routerAccountId: "0.0.7098748",
  vstaTokenId: "0.0.7098743",
  vstaTokenAddress: "0x00000000000000000000000000000000006c5177",
  userAccount: "0.0.6175751"
};

console.log('📋 Contract Information:');
console.log(`  Router Address: ${contractInfo.routerAddress}`);
console.log(`  Router Account ID: ${contractInfo.routerAccountId}`);
console.log(`  VSTA Token ID: ${contractInfo.vstaTokenId}`);
console.log(`  VSTA Token Address: ${contractInfo.vstaTokenAddress}`);
console.log(`  User Account: ${contractInfo.userAccount}`);
console.log('');

console.log('🔍 Manual Check Steps:');
console.log('');
console.log('Step 1: Check Router Association');
console.log(`  • Go to: https://hashscan.io/testnet/account/${contractInfo.routerAccountId}`);
console.log(`  • Look for VSTA token (${contractInfo.vstaTokenId}) in token list`);
console.log(`  • If found, Router is associated with VSTA token`);
console.log('');

console.log('Step 2: Check User Association');
console.log(`  • Go to: https://hashscan.io/testnet/account/${contractInfo.userAccount}`);
console.log(`  • Verify VSTA token (${contractInfo.vstaTokenId}) is associated`);
console.log(`  • Check token balance > 0`);
console.log('');

console.log('Step 3: Check Token Approval');
console.log(`  • Verify VSTA token is approved for Router contract`);
console.log(`  • Approval amount should be >= transaction amount`);
console.log('');

console.log('✅ Expected Results After Association:');
console.log('  • Router contract shows VSTA token in its token list');
console.log('  • User can add liquidity with VSTA/WHBAR pair');
console.log('  • No more contract execution errors');
console.log('  • Successful pool creation and LP token minting');
console.log('');

console.log('🧪 Test Instructions:');
console.log('  1. Complete VSTA-Router association');
console.log('  2. Restart frontend: yarn start:http');
console.log('  3. Go to: http://localhost:3000/create');
console.log('  4. Select VSTA and WHBAR tokens');
console.log('  5. Enter amounts (minimum 0.001 each)');
console.log('  6. Try adding liquidity');
console.log('  7. Check browser console for detailed logs');
console.log('');

console.log('❌ If Still Getting Errors:');
console.log('  • Check Router contract state on HashScan');
console.log('  • Verify all token associations');
console.log('  • Check token balances and approvals');
console.log('  • Ensure sufficient gas limits');
console.log('  • Check browser console for specific error messages');
console.log('');

console.log('📊 Success Indicators:');
console.log('  ✅ Router contract associated with VSTA token');
console.log('  ✅ User account associated with VSTA token');
console.log('  ✅ VSTA token approved for Router contract');
console.log('  ✅ Sufficient token balances');
console.log('  ✅ No contract execution errors');
console.log('  ✅ Successful liquidity addition');
console.log('');

console.log('🎯 Next Steps:');
console.log('  1. Follow the association steps above');
console.log('  2. Verify association on HashScan');
console.log('  3. Test adding liquidity');
console.log('  4. Check for any remaining errors');
console.log('  5. Report results for further assistance if needed');
