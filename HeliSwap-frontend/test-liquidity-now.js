// Test liquidity addition with detailed debugging
const fs = require('fs');

console.log('🧪 TESTING VSTA/WHBAR LIQUIDITY ADDITION');
console.log('');

// Check if frontend is running
console.log('📋 Frontend Status Check:');
console.log('   Frontend should be running at: http://localhost:3000');
console.log('   If not running, start with: yarn start:http');
console.log('');

// Check critical configuration
console.log('🔍 Critical Configuration Check:');
if (fs.existsSync('.env')) {
  const envContent = fs.readFileSync('.env', 'utf8');
  
  const routerAddress = envContent.match(/REACT_APP_ROUTER_ADDRESS=(.+)/);
  const vstaTokenId = envContent.match(/REACT_APP_VSTA_TOKEN_ID=(.+)/);
  const routerAccountId = envContent.match(/REACT_APP_ROUTER_ACCOUNT_ID=(.+)/);
  
  if (routerAddress) {
    console.log(`✅ Router Address: ${routerAddress[1]}`);
  } else {
    console.log('❌ Router Address not found');
  }
  
  if (vstaTokenId) {
    console.log(`✅ VSTA Token ID: ${vstaTokenId[1]}`);
  } else {
    console.log('❌ VSTA Token ID not found');
  }
  
  if (routerAccountId) {
    console.log(`✅ Router Account ID: ${routerAccountId[1]}`);
  } else {
    console.log('❌ Router Account ID not found');
  }
}
console.log('');

// Provide step-by-step testing guide
console.log('🎯 STEP-BY-STEP TESTING GUIDE:');
console.log('');
console.log('1. OPEN BROWSER:');
console.log('   • Go to: http://localhost:3000');
console.log('   • Open Developer Tools (F12)');
console.log('   • Go to Console tab');
console.log('');

console.log('2. CONNECT WALLET:');
console.log('   • Click "Connect Wallet" button');
console.log('   • Select HashPack wallet');
console.log('   • Ensure account 0.0.6175751 is connected');
console.log('   • Verify VSTA token is visible in wallet');
console.log('');

console.log('3. GO TO CREATE POOL:');
console.log('   • Click "Create Pool" or go to /create');
console.log('   • You should see token selection interface');
console.log('');

console.log('4. SELECT TOKENS:');
console.log('   • First token: Search for "VSTA" or use address 0.0.7098743');
console.log('   • Second token: Search for "WHBAR" or use address 0x00000000000000000000000000000000004340cb');
console.log('   • Both tokens should load successfully');
console.log('');

console.log('5. ENTER AMOUNTS:');
console.log('   • VSTA amount: 0.001 (minimum)');
console.log('   • WHBAR amount: 0.001 (minimum)');
console.log('   • Check that amounts are valid');
console.log('');

console.log('6. ADD LIQUIDITY:');
console.log('   • Click "Add Liquidity" button');
console.log('   • Check browser console for any errors');
console.log('   • Watch for wallet popup');
console.log('');

console.log('7. WALLET CONFIRMATION:');
console.log('   • HashPack wallet should popup');
console.log('   • Review transaction details');
console.log('   • Click "Approve" or "Confirm"');
console.log('   • Wait for transaction confirmation');
console.log('');

console.log('🔍 DEBUGGING TIPS:');
console.log('');
console.log('• If "Object Object" error appears:');
console.log('  - Check browser console for detailed error');
console.log('  - Look for specific error messages');
console.log('  - Check Network tab for failed requests');
console.log('');

console.log('• If tokens don\'t load:');
console.log('  - Check if VSTA token is associated with your account');
console.log('  - Verify token addresses are correct');
console.log('  - Try refreshing the page');
console.log('');

console.log('• If transaction fails:');
console.log('  - Check token balances');
console.log('  - Verify VSTA token approval for Router');
console.log('  - Check gas limits');
console.log('  - Ensure proper token association');
console.log('');

console.log('• If wallet doesn\'t popup:');
console.log('  - Check wallet connection');
console.log('  - Try reconnecting wallet');
console.log('  - Check browser popup blockers');
console.log('');

console.log('📊 EXPECTED RESULTS:');
console.log('');
console.log('✅ SUCCESS SCENARIO:');
console.log('  • Tokens load successfully');
console.log('  • Amounts are accepted');
console.log('  • Wallet popup appears');
console.log('  • Transaction is confirmed');
console.log('  • Pool is created successfully');
console.log('  • LP tokens are minted');
console.log('');

console.log('❌ COMMON FAILURES:');
console.log('  • "Object Object" error → Check console for details');
console.log('  • "Insufficient balance" → Check token balances');
console.log('  • "Token not associated" → Associate VSTA token');
console.log('  • "Contract execution failed" → Check approvals');
console.log('  • "Gas limit exceeded" → Reduce amounts');
console.log('');

console.log('🚨 CRITICAL CHECKS:');
console.log('');
console.log('1. VSTA Token Association:');
console.log('   • User account ↔ VSTA token: MUST be associated');
console.log('   • Router contract ↔ VSTA token: MUST be associated');
console.log('   • Router Account ID: 0.0.7098748');
console.log('   • VSTA Token ID: 0.0.7098743');
console.log('');

console.log('2. VSTA Token Approval:');
console.log('   • VSTA token must be approved for Router contract');
console.log('   • Approval amount should be sufficient');
console.log('   • Check HashPack wallet allowances section');
console.log('');

console.log('3. Token Balances:');
console.log('   • User must have VSTA tokens');
console.log('   • User must have HBAR for gas');
console.log('   • Minimum amounts: 0.001 each');
console.log('');

console.log('🎯 FINAL TEST:');
console.log('');
console.log('1. Open: http://localhost:3000/create');
console.log('2. Select VSTA and WHBAR tokens');
console.log('3. Enter 0.001 for each token');
console.log('4. Click "Add Liquidity"');
console.log('5. Check browser console for errors');
console.log('6. Report any specific error messages');
console.log('');

console.log('✅ If all checks pass, liquidity addition should work!');
console.log('❌ If errors persist, check browser console for details');
