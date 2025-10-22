// Debug script để kiểm tra CONTRACT_REVERT_EXECUTED
const fs = require('fs');
const path = require('path');

console.log('🔍 Debugging CONTRACT_REVERT_EXECUTED Error...');
console.log('');

// Kiểm tra contract addresses
const envPath = path.join(__dirname, '.env');
if (fs.existsSync(envPath)) {
  const envContent = fs.readFileSync(envPath, 'utf8');
  console.log('📋 Environment Variables:');
  console.log(envContent);
  console.log('');
} else {
  console.log('❌ .env file not found');
}

// Kiểm tra deployment info
const deploymentPath = path.join(__dirname, '../HeliSwap-contracts/deployment-addresses.json');
if (fs.existsSync(deploymentPath)) {
  const deploymentInfo = JSON.parse(fs.readFileSync(deploymentPath, 'utf8'));
  console.log('📋 Deployment Info:');
  console.log(JSON.stringify(deploymentInfo, null, 2));
  console.log('');
} else {
  console.log('❌ deployment-addresses.json not found');
}

// Kiểm tra VSTA token info
const vstaPath = path.join(__dirname, '../HeliSwap-contracts/vsta-token-info.json');
if (fs.existsSync(vstaPath)) {
  const vstaInfo = JSON.parse(fs.readFileSync(vstaPath, 'utf8'));
  console.log('📋 VSTA Token Info:');
  console.log(JSON.stringify(vstaInfo, null, 2));
  console.log('');
} else {
  console.log('❌ vsta-token-info.json not found');
}

console.log('🔧 Common causes of CONTRACT_REVERT_EXECUTED:');
console.log('1. Insufficient token balance');
console.log('2. Token not approved for Router contract');
console.log('3. Token not associated with user account');
console.log('4. Invalid token amounts (zero or negative)');
console.log('5. Router contract not associated with token');
console.log('6. Insufficient HBAR balance for transaction');
console.log('7. Gas limit too low');
console.log('8. Token address resolution issues');
console.log('');

console.log('🎯 Debug Steps:');
console.log('1. Check browser console for detailed logs');
console.log('2. Verify token balances in wallet');
console.log('3. Check token approvals');
console.log('4. Verify token associations');
console.log('5. Check gas limits in transaction');
console.log('6. Verify contract addresses are correct');
