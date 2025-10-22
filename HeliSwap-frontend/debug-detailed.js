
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
