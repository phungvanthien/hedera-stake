
// Script để kiểm tra Router contract association
console.log('🔍 Checking Router Contract Association...');
console.log('');

console.log('📋 Router Contract Information:');
console.log('  Router Account ID: 0.0.7098748');
console.log('  VSTA Token ID: 0.0.7098743');
console.log('  User Account: 0.0.6175751');
console.log('');

console.log('🔍 Manual Check Steps:');
console.log('  1. Go to: https://hashscan.io/testnet/account/0.0.7098748');
console.log('  2. Look for VSTA token (0.0.7098743) in token list');
console.log('  3. If not found, Router needs VSTA token association');
console.log('  4. Check if Router contract is active');
console.log('');

console.log('🛠️ If Router Not Associated with VSTA:');
console.log('  • This is the most likely cause of persistent errors');
console.log('  • Router contract must be associated with VSTA token');
console.log('  • This requires contract owner permissions');
console.log('  • May need to redeploy contracts with proper associations');
console.log('');

console.log('✅ After Router Association:');
console.log('  • VSTA token will be available to Router contract');
console.log('  • Liquidity operations should work');
console.log('  • CONTRACT_REVERT_EXECUTED errors should be resolved');
console.log('  • Test at http://localhost:3000/create');
