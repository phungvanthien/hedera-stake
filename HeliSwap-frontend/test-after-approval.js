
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
