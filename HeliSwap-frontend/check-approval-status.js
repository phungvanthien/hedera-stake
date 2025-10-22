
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
