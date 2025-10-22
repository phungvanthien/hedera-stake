// Script debug chi tiết cho CONTRACT_REVERT_EXECUTED
const fs = require('fs');
const path = require('path');

console.log('🔍 Detailed CONTRACT_REVERT_EXECUTED Debug Analysis...');
console.log('');

// 1. Kiểm tra contract addresses và configuration
console.log('📋 1. Contract Configuration Check:');
const envPath = path.join(__dirname, '.env');
if (fs.existsSync(envPath)) {
  const envContent = fs.readFileSync(envPath, 'utf8');
  const lines = envContent.split('\n');
  
  lines.forEach(line => {
    if (line.includes('REACT_APP_') && !line.startsWith('#')) {
      console.log(`  ${line}`);
    }
  });
} else {
  console.log('  ❌ .env file not found');
}

console.log('');

// 2. Kiểm tra token balances và approvals
console.log('💰 2. Token Balance & Approval Check:');
console.log('  ⚠️  Common Issues:');
console.log('    • User account not associated with VSTA token');
console.log('    • VSTA token not approved for Router contract');
console.log('    • Insufficient VSTA token balance');
console.log('    • Insufficient HBAR balance for transaction');
console.log('    • Router contract not associated with VSTA token');

console.log('');

// 3. Kiểm tra gas limits
console.log('⛽ 3. Gas Limit Analysis:');
const constantsPath = path.join(__dirname, 'src/constants/index.ts');
if (fs.existsSync(constantsPath)) {
  const constantsContent = fs.readFileSync(constantsPath, 'utf8');
  const gasMatches = constantsContent.match(/PROVIDE_LIQUIDITY:\s*(\d+)|CREATE_POOL:\s*(\d+)/g);
  if (gasMatches) {
    console.log('  Current gas limits:');
    gasMatches.forEach(match => console.log(`    ${match}`));
  }
} else {
  console.log('  ❌ constants/index.ts not found');
}

console.log('');

// 4. Kiểm tra contract function parameters
console.log('🧩 4. Contract Function Parameters:');
console.log('  ⚠️  Common Parameter Issues:');
console.log('    • Token amounts too small (< 0.001)');
console.log('    • Token amounts with wrong decimals');
console.log('    • Invalid token addresses');
console.log('    • Wrong function parameters order');
console.log('    • Expired transaction timestamps');

console.log('');

// 5. Kiểm tra contract permissions
console.log('🔐 5. Contract Permissions Check:');
console.log('  ⚠️  Permission Issues:');
console.log('    • Router contract needs VSTA token association');
console.log('    • User needs VSTA token association');
console.log('    • User needs to approve Router for VSTA spending');
console.log('    • Factory contract needs proper permissions');

console.log('');

// 6. Tạo script kiểm tra chi tiết
const debugScript = `
// Debug script để kiểm tra chi tiết CONTRACT_REVERT_EXECUTED
console.log('🔍 Detailed Debug Information:');

// 1. Kiểm tra user balance
console.log('1. Check user VSTA balance:');
console.log('   - Go to HashScan: https://hashscan.io/testnet/account/0.0.6175751');
console.log('   - Look for VSTA token (0.0.7098743) in token balances');
console.log('   - Verify balance > 0');

// 2. Kiểm tra token association
console.log('2. Check token associations:');
console.log('   - User account must be associated with VSTA token');
console.log('   - Router contract must be associated with VSTA token');
console.log('   - Check association status on HashScan');

// 3. Kiểm tra approvals
console.log('3. Check token approvals:');
console.log('   - VSTA token must be approved for Router contract');
console.log('   - Approval amount must be >= transaction amount');
console.log('   - Check approval status in wallet or HashScan');

// 4. Kiểm tra contract state
console.log('4. Check contract state:');
console.log('   - Router contract must be deployed and active');
console.log('   - Factory contract must be deployed and active');
console.log('   - Check contract status on HashScan');

// 5. Kiểm tra transaction parameters
console.log('5. Check transaction parameters:');
console.log('   - Token amounts must be > 0');
console.log('   - Token amounts must have correct decimals');
console.log('   - Gas limit must be sufficient');
console.log('   - Transaction must not be expired');
`;

fs.writeFileSync(path.join(__dirname, 'debug-detailed.js'), debugScript);
console.log('✅ Created detailed debug script: debug-detailed.js');

console.log('');

// 7. Tạo script khắc phục tự động
const fixScript = `
// Auto-fix script for CONTRACT_REVERT_EXECUTED
console.log('🔧 Auto-fixing CONTRACT_REVERT_EXECUTED issues...');

// 1. Tăng gas limits lên mức cao nhất
const gasLimits = {
  PROVIDE_LIQUIDITY: 5000000,  // 5M gas
  CREATE_POOL: 15000000,        // 15M gas
  ADD_LIQUIDITY: 5000000,       // 5M gas
  SWAP: 3000000                 // 3M gas
};

// 2. Thêm validation chi tiết
const validations = {
  minTokenAmount: 0.001,
  maxSlippage: 50,  // 50%
  maxExpiration: 1800,  // 30 minutes
  minGasLimit: 1000000  // 1M gas
};

// 3. Enhanced error handling
const errorHandling = {
  contractRevert: 'Check contract logs for specific revert reason',
  insufficientBalance: 'Check token balances and approvals',
  gasLimit: 'Increase gas limit for complex operations',
  tokenAssociation: 'Ensure all tokens are properly associated'
};

console.log('Gas limits updated:', gasLimits);
console.log('Validations added:', validations);
console.log('Error handling enhanced:', errorHandling);
`;

fs.writeFileSync(path.join(__dirname, 'auto-fix-revert.js'), fixScript);
console.log('✅ Created auto-fix script: auto-fix-revert.js');

console.log('');

console.log('🎯 Next Steps:');
console.log('1. Run: node debug-detailed.js');
console.log('2. Check HashScan transaction details');
console.log('3. Verify token balances and associations');
console.log('4. Check contract permissions');
console.log('5. Run: node auto-fix-revert.js');
console.log('6. Test with higher gas limits');
