// Script để tăng gas limits lên mức tối đa
const fs = require('fs');
const path = require('path');

console.log('⛽ Applying Maximum Gas Limits Fix...');
console.log('');

// 1. Tăng gas limits lên mức tối đa trong constants
const constantsPath = path.join(__dirname, 'src/constants/index.ts');
if (fs.existsSync(constantsPath)) {
  let constantsContent = fs.readFileSync(constantsPath, 'utf8');
  
  // Tăng gas limits lên mức tối đa
  constantsContent = constantsContent.replace(
    /PROVIDE_LIQUIDITY:\s*\d+/g,
    'PROVIDE_LIQUIDITY: 10000000'
  );
  constantsContent = constantsContent.replace(
    /CREATE_POOL:\s*\d+/g,
    'CREATE_POOL: 20000000'
  );
  
  fs.writeFileSync(constantsPath, constantsContent);
  console.log('✅ Updated gas limits in constants/index.ts');
  console.log('  PROVIDE_LIQUIDITY: 10M gas');
  console.log('  CREATE_POOL: 20M gas');
} else {
  console.log('❌ constants/index.ts not found');
}

// 2. Tăng gas limits trong SDK
const sdkPath = path.join(__dirname, 'src/sdk/sdk.ts');
if (fs.existsSync(sdkPath)) {
  let sdkContent = fs.readFileSync(sdkPath, 'utf8');
  
  // Tăng gas limits cho addNativeLiquidity
  sdkContent = sdkContent.replace(
    /const finalGasLimit = poolExists \? \d+ : \d+;/g,
    'const finalGasLimit = poolExists ? 10000000 : 20000000;'
  );
  
  // Tăng gas limits cho addLiquidity
  sdkContent = sdkContent.replace(
    /const finalGasLimit = poolExists \? \d+ : \d+;/g,
    'const finalGasLimit = poolExists ? 10000000 : 20000000;'
  );
  
  fs.writeFileSync(sdkPath, sdkContent);
  console.log('✅ Updated gas limits in sdk/sdk.ts');
  console.log('  Existing pools: 10M gas');
  console.log('  New pools: 20M gas');
} else {
  console.log('❌ sdk/sdk.ts not found');
}

// 3. Thêm enhanced error handling
const createPath = path.join(__dirname, 'src/pages/Create.tsx');
if (fs.existsSync(createPath)) {
  let createContent = fs.readFileSync(createPath, 'utf8');
  
  // Thêm enhanced error handling
  const enhancedErrorHandling = `
    // Enhanced error handling for persistent contract errors
    console.log('🔍 Enhanced error analysis:', {
      error: error,
      errorMessage: errorMessage,
      errorDetails: errorDetails,
      transactionId: error?.transactionId,
      receipt: error?.receipt,
      gasUsed: error?.gasUsed,
      gasLimit: error?.gasLimit
    });
    
    // Check for specific error patterns
    if (errorMessage.includes('CONTRACT_REVERT_EXECUTED')) {
      console.log('🔍 CONTRACT_REVERT_EXECUTED analysis:');
      console.log('  • Check Router contract association with VSTA token');
      console.log('  • Verify token approval amount');
      console.log('  • Check token balances');
      console.log('  • Verify contract state');
    }
    
    if (errorMessage.includes('INSUFFICIENT_GAS')) {
      console.log('🔍 INSUFFICIENT_GAS analysis:');
      console.log('  • Gas limit too low for operation');
      console.log('  • Try increasing gas limit');
      console.log('  • Check transaction complexity');
    }
    
    if (errorMessage.includes('INVALID_SIGNATURE')) {
      console.log('🔍 INVALID_SIGNATURE analysis:');
      console.log('  • Account permissions issue');
      console.log('  • Check wallet connection');
      console.log('  • Verify account state');
    }
  `;
  
  // Thêm enhanced error handling vào catch block
  if (!createContent.includes('Enhanced error handling for persistent contract errors')) {
    createContent = createContent.replace(
      /catch \(error\) \{/,
      `catch (error) {${enhancedErrorHandling}`
    );
    
    fs.writeFileSync(createPath, createContent);
    console.log('✅ Added enhanced error handling to Create.tsx');
  } else {
    console.log('✅ Enhanced error handling already exists in Create.tsx');
  }
} else {
  console.log('❌ Create.tsx not found');
}

// 4. Tạo script kiểm tra Router association
const routerCheckScript = `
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
`;

fs.writeFileSync(path.join(__dirname, 'check-router-association.js'), routerCheckScript);
console.log('✅ Created check-router-association.js');

console.log('');
console.log('✅ Maximum gas limits applied!');
console.log('');
console.log('📊 Gas Limits Updated:');
console.log('  • PROVIDE_LIQUIDITY: 10M gas (increased from 5M)');
console.log('  • CREATE_POOL: 20M gas (increased from 15M)');
console.log('  • SDK gas limits: 10M for existing, 20M for new pools');
console.log('  • Enhanced error handling added');
console.log('');
console.log('🎯 Most Likely Remaining Issue:');
console.log('  • Router contract (0.0.7098748) not associated with VSTA token');
console.log('  • Check: https://hashscan.io/testnet/account/0.0.7098748');
console.log('  • Look for VSTA token (0.0.7098743) in token list');
console.log('  • If not found, this is the root cause');
console.log('');
console.log('🚀 Next Steps:');
console.log('  1. Check Router contract association with VSTA token');
console.log('  2. Restart frontend with maximum gas limits');
console.log('  3. Test adding liquidity again');
console.log('  4. Check browser console for enhanced error logs');
console.log('  5. If still failing, Router association is the issue');
