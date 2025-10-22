// Debug script for wallet "Object Object" error
const fs = require('fs');
const path = require('path');

console.log('🔍 DEBUGGING WALLET "OBJECT OBJECT" ERROR');
console.log('');

// Check current configuration
console.log('📋 Current Configuration:');
if (fs.existsSync('.env')) {
  const envContent = fs.readFileSync('.env', 'utf8');
  const lines = envContent.split('\n');
  lines.forEach(line => {
    if (line.includes('ROUTER') || line.includes('VSTA') || line.includes('WHBAR')) {
      console.log(`   ${line}`);
    }
  });
}
console.log('');

// Check if VSTA token is properly configured
console.log('🔍 VSTA Token Configuration Check:');
if (fs.existsSync('src/token-list/testnet.tokenlist.json')) {
  const tokenList = JSON.parse(fs.readFileSync('src/token-list/testnet.tokenlist.json', 'utf8'));
  const vstaToken = tokenList.tokens.find(token => token.symbol === 'VSTA');
  
  if (vstaToken) {
    console.log('✅ VSTA token found in token list:');
    console.log(`   Address: ${vstaToken.address}`);
    console.log(`   Symbol: ${vstaToken.symbol}`);
    console.log(`   Decimals: ${vstaToken.decimals}`);
    console.log(`   Name: ${vstaToken.name}`);
  } else {
    console.log('❌ VSTA token not found in token list');
  }
}
console.log('');

// Check SDK configuration
console.log('🔍 SDK Configuration Check:');
if (fs.existsSync('src/sdk/sdk.ts')) {
  const sdkContent = fs.readFileSync('src/sdk/sdk.ts', 'utf8');
  
  // Check for Router address
  if (sdkContent.includes('0x00000000000000000000000000000000006c6592')) {
    console.log('✅ Router address found in SDK');
  } else {
    console.log('❌ Router address not found in SDK');
  }
  
  // Check for VSTA token address
  if (sdkContent.includes('0x00000000000000000000000000000000006c5177')) {
    console.log('✅ VSTA token address found in SDK');
  } else {
    console.log('❌ VSTA token address not found in SDK');
  }
}
console.log('');

// Check constants
console.log('🔍 Constants Check:');
if (fs.existsSync('src/constants/index.ts')) {
  const constantsContent = fs.readFileSync('src/constants/index.ts', 'utf8');
  
  // Check gas limits
  const gasMatch = constantsContent.match(/PROVIDE_LIQUIDITY.*?(\d+)/);
  if (gasMatch) {
    console.log(`✅ PROVIDE_LIQUIDITY gas limit: ${gasMatch[1]}`);
  }
  
  const createPoolMatch = constantsContent.match(/CREATE_POOL.*?(\d+)/);
  if (createPoolMatch) {
    console.log(`✅ CREATE_POOL gas limit: ${createPoolMatch[1]}`);
  }
}
console.log('');

// Check Create.tsx for error handling
console.log('🔍 Create.tsx Error Handling Check:');
if (fs.existsSync('src/pages/Create.tsx')) {
  const createContent = fs.readFileSync('src/pages/Create.tsx', 'utf8');
  
  if (createContent.includes('Object Object')) {
    console.log('✅ "Object Object" error handling found');
  } else {
    console.log('❌ "Object Object" error handling not found');
  }
  
  if (createContent.includes('CONTRACT_REVERT_EXECUTED')) {
    console.log('✅ CONTRACT_REVERT_EXECUTED handling found');
  } else {
    console.log('❌ CONTRACT_REVERT_EXECUTED handling not found');
  }
}
console.log('');

// Provide debugging steps
console.log('🛠️ DEBUGGING STEPS:');
console.log('');
console.log('1. Check Browser Console:');
console.log('   - Open browser dev tools (F12)');
console.log('   - Go to Console tab');
console.log('   - Look for detailed error messages');
console.log('   - Check Network tab for failed requests');
console.log('');

console.log('2. Check Wallet Connection:');
console.log('   - Ensure HashPack wallet is connected');
console.log('   - Check if account 0.0.6175751 is active');
console.log('   - Verify VSTA token is visible in wallet');
console.log('');

console.log('3. Check Token Association:');
console.log('   - VSTA token should be associated with user account');
console.log('   - VSTA token should be associated with Router contract');
console.log('   - Router Account ID: 0.0.7098748');
console.log('   - VSTA Token ID: 0.0.7098743');
console.log('');

console.log('4. Check Token Approval:');
console.log('   - VSTA token should be approved for Router contract');
console.log('   - Approval amount should be sufficient');
console.log('   - Check HashPack wallet allowances section');
console.log('');

console.log('5. Test with Minimal Amounts:');
console.log('   - Try with 0.001 VSTA and 0.001 WHBAR');
console.log('   - Check if error persists with minimal amounts');
console.log('');

console.log('6. Check Network Status:');
console.log('   - Ensure you are on Hedera Testnet');
console.log('   - Check if testnet is operational');
console.log('   - Verify contract addresses are correct');
console.log('');

console.log('🎯 COMMON SOLUTIONS:');
console.log('');
console.log('• If "Object Object" persists:');
console.log('  - Check browser console for detailed errors');
console.log('  - Verify token association and approval');
console.log('  - Try refreshing the page');
console.log('  - Check wallet connection status');
console.log('');

console.log('• If GraphQL API is down:');
console.log('  - This is normal, fallback data will be used');
console.log('  - Pool creation should still work');
console.log('  - Focus on wallet error resolution');
console.log('');

console.log('• If transaction fails:');
console.log('  - Check token balances');
console.log('  - Verify approvals');
console.log('  - Check gas limits');
console.log('  - Ensure proper token association');
console.log('');

console.log('📞 NEXT STEPS:');
console.log('1. Open browser: http://localhost:3000');
console.log('2. Go to Create Pool page');
console.log('3. Open browser dev tools (F12)');
console.log('4. Try adding liquidity and check console errors');
console.log('5. Report specific error messages found');
console.log('');

console.log('✅ This script has checked all major configuration points');
console.log('   Focus on browser console errors for detailed debugging');
