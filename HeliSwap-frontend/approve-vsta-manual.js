// Manual guide để approve VSTA token cho Router contract
console.log('🔐 VSTA Token Approval Guide');
console.log('');

console.log('❌ Problem Identified:');
console.log('  VSTA token (0.0.7098743) is not approved for Router contract');
console.log('  This causes CONTRACT_REVERT_EXECUTED when adding liquidity');
console.log('');

console.log('📋 Required Information:');
console.log('  VSTA Token ID: 0.0.7098743');
console.log('  Router Address: 0x00000000000000000000000000000000006c516c');
console.log('  User Account: 0.0.6175751');
console.log('');

console.log('🛠️ Manual Approval Steps:');
console.log('');

console.log('Step 1: Open HashPack Wallet');
console.log('  • Make sure you are connected to Hedera Testnet');
console.log('  • Ensure your account 0.0.6175751 is active');
console.log('');

console.log('Step 2: Find VSTA Token');
console.log('  • Look for "Vista Token" in your token list');
console.log('  • Token ID: 0.0.7098743');
console.log('  • If not visible, add it manually');
console.log('');

console.log('Step 3: Approve VSTA Token');
console.log('  • Click on VSTA token');
console.log('  • Look for "Approve" or "Allowance" button');
console.log('  • If not visible, try these methods:');
console.log('    - Go to token details page');
console.log('    - Look for "Manage" or "Settings" option');
console.log('    - Check for "Approve" or "Allowance" section');
console.log('');

console.log('Step 4: Set Approval Parameters');
console.log('  • Spender Address: 0x00000000000000000000000000000000006c516c');
console.log('  • Amount: 1000000000000 (1,000,000 VSTA with 3 decimals)');
console.log('  • Or use "Max" if available');
console.log('');

console.log('Step 5: Confirm Transaction');
console.log('  • Review the approval transaction');
console.log('  • Confirm in HashPack wallet');
console.log('  • Wait for transaction confirmation');
console.log('');

console.log('🔍 Alternative Methods:');
console.log('');

console.log('Method 1: Direct Contract Interaction');
console.log('  • Go to Router contract on HashScan');
console.log('  • Use "Contract Execute" function');
console.log('  • Call "approve" function with parameters');
console.log('');

console.log('Method 2: Use Frontend Interface');
console.log('  • Go to http://localhost:3000/create');
console.log('  • Select VSTA token');
console.log('  • Frontend should prompt for approval');
console.log('  • Follow the approval flow');
console.log('');

console.log('Method 3: Use Hedera SDK');
console.log('  • Create approval transaction programmatically');
console.log('  • Use ContractExecuteTransaction');
console.log('  • Call Router contract approve function');
console.log('');

console.log('✅ After Approval:');
console.log('  • VSTA token will be approved for Router contract');
console.log('  • You can now add liquidity with VSTA/WHBAR');
console.log('  • CONTRACT_REVERT_EXECUTED error should be resolved');
console.log('  • Go to http://localhost:3000/create to test');
console.log('');

console.log('🧪 Test Instructions:');
console.log('  1. Complete VSTA token approval');
console.log('  2. Go to http://localhost:3000/create');
console.log('  3. Select VSTA and WHBAR tokens');
console.log('  4. Enter amounts (minimum 0.001 each)');
console.log('  5. Try adding liquidity');
console.log('  6. Check browser console for detailed logs');
console.log('');

console.log('🎯 Expected Results:');
console.log('  • No more CONTRACT_REVERT_EXECUTED errors');
console.log('  • Successful liquidity addition');
console.log('  • VSTA/WHBAR pool creation');
console.log('  • LP tokens received');
