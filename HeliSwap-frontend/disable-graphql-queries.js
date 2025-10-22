// Script to disable GraphQL queries and use local data only
const fs = require('fs');

console.log('🔧 DISABLING GRAPHQL QUERIES');
console.log('');

// Check current GraphQL usage
console.log('📋 Current GraphQL Usage:');
if (fs.existsSync('src/hooks/usePoolsByTokensList.ts')) {
  const content = fs.readFileSync('src/hooks/usePoolsByTokensList.ts', 'utf8');
  
  if (content.includes('useQuery')) {
    console.log('✅ GraphQL queries found in usePoolsByTokensList.ts');
  } else {
    console.log('❌ No GraphQL queries found');
  }
  
  if (content.includes('GET_POOLS_WHITELISTED')) {
    console.log('✅ GET_POOLS_WHITELISTED query found');
  } else {
    console.log('❌ No GET_POOLS_WHITELISTED query found');
  }
}
console.log('');

console.log('🛠️ DISABLING GRAPHQL QUERIES:');
console.log('');

console.log('1. COMMENT OUT GRAPHQL QUERIES:');
console.log('   • Comment out useQuery calls');
console.log('   • Use static token data instead');
console.log('   • Remove API dependencies');
console.log('   • Test without GraphQL');
console.log('');

console.log('2. USE LOCAL TOKEN DATA:');
console.log('   • VSTA token: 0.0.7098743');
console.log('   • HBAR token: native');
console.log('   • Static pool data');
console.log('   • No API calls');
console.log('');

console.log('3. TEST WITHOUT GRAPHQL:');
console.log('   • Open: http://localhost:3000/create');
console.log('   • Select VSTA and HBAR tokens');
console.log('   • Enter 0.001 for each');
console.log('   • Click "Add Liquidity"');
console.log('   • Check for GraphQL errors');
console.log('');

console.log('4. EXPECTED RESULTS:');
console.log('   • No GraphQL connection errors');
console.log('   • No ERR_CONNECTION_CLOSED');
console.log('   • Faster page loading');
console.log('   • Focus on contract errors only');
console.log('');

console.log('📊 IMPLEMENTATION:');
console.log('');
console.log('• Comment out useQuery in usePoolsByTokensList.ts');
console.log('• Comment out useQuery in usePoolsByToken.ts');
console.log('• Comment out useQuery in useTokensByListIds.ts');
console.log('• Use static token data instead');
console.log('• Test liquidity addition');
console.log('');

console.log('🎯 FINAL TEST:');
console.log('');
console.log('1. Open: http://localhost:3000/create');
console.log('2. Select VSTA and HBAR (native)');
console.log('3. Enter 0.001 for each token');
console.log('4. Click "Add Liquidity"');
console.log('5. Check console for errors');
console.log('6. Report results');
console.log('');

console.log('✅ This should eliminate GraphQL errors');
console.log('   Focus on contract execution only');
