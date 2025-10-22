// Auto-fix script for CONTRACT_REVERT_EXECUTED
const fs = require('fs');
const path = require('path');

console.log('🔧 Auto-fixing CONTRACT_REVERT_EXECUTED issues...');
console.log('');

// 1. Tăng gas limits lên mức cao nhất
console.log('⛽ 1. Increasing gas limits to maximum safe values...');

const constantsPath = path.join(__dirname, 'src/constants/index.ts');
if (fs.existsSync(constantsPath)) {
  let constantsContent = fs.readFileSync(constantsPath, 'utf8');
  
  // Tăng gas limits lên mức cao nhất
  constantsContent = constantsContent.replace(
    /PROVIDE_LIQUIDITY:\s*\d+/g,
    'PROVIDE_LIQUIDITY: 5000000'
  );
  constantsContent = constantsContent.replace(
    /CREATE_POOL:\s*\d+/g,
    'CREATE_POOL: 15000000'
  );
  
  fs.writeFileSync(constantsPath, constantsContent);
  console.log('  ✅ PROVIDE_LIQUIDITY: 5M gas');
  console.log('  ✅ CREATE_POOL: 15M gas');
} else {
  console.log('  ❌ constants/index.ts not found');
}

// 2. Tăng gas limits trong SDK
console.log('');
console.log('🔧 2. Updating SDK gas limits...');

const sdkPath = path.join(__dirname, 'src/sdk/sdk.ts');
if (fs.existsSync(sdkPath)) {
  let sdkContent = fs.readFileSync(sdkPath, 'utf8');
  
  // Tăng gas limits cho addNativeLiquidity
  sdkContent = sdkContent.replace(
    /const finalGasLimit = poolExists \? \d+ : \d+;/g,
    'const finalGasLimit = poolExists ? 5000000 : 15000000;'
  );
  
  // Tăng gas limits cho addLiquidity
  sdkContent = sdkContent.replace(
    /const finalGasLimit = poolExists \? \d+ : \d+;/g,
    'const finalGasLimit = poolExists ? 5000000 : 15000000;'
  );
  
  fs.writeFileSync(sdkPath, sdkContent);
  console.log('  ✅ SDK gas limits updated: 5M for existing, 15M for new pools');
} else {
  console.log('  ❌ sdk/sdk.ts not found');
}

// 3. Thêm validation chi tiết
console.log('');
console.log('🛡️ 3. Adding enhanced validation...');

const createPath = path.join(__dirname, 'src/pages/Create.tsx');
if (fs.existsSync(createPath)) {
  let createContent = fs.readFileSync(createPath, 'utf8');
  
  // Thêm validation chi tiết hơn
  const enhancedValidation = `
    // Enhanced validation for CONTRACT_REVERT_EXECUTED prevention
    console.log('🔍 Pre-transaction validation:', {
      tokenAAmount: tokenAAmount,
      tokenBAmount: tokenBAmount,
      tokenAId: tokenAId,
      tokenBId: tokenBId,
      userBalance: userBalances,
      approved: approved
    });
    
    // Validate token amounts
    if (tokenAAmount && parseFloat(tokenAAmount) <= 0) {
      toast.error('Token A amount must be greater than 0');
      return;
    }
    if (tokenBAmount && parseFloat(tokenBAmount) <= 0) {
      toast.error('Token B amount must be greater than 0');
      return;
    }
    
    // Validate minimum amounts
    if (tokenAAmount && parseFloat(tokenAAmount) < 0.001) {
      toast.error('Token A amount too small (minimum 0.001)');
      return;
    }
    if (tokenBAmount && parseFloat(tokenBAmount) < 0.001) {
      toast.error('Token B amount too small (minimum 0.001)');
      return;
    }
    
    // Validate token balances
    if (tokenAId && userBalances[tokenAId] && parseFloat(tokenAAmount) > parseFloat(userBalances[tokenAId])) {
      toast.error('Insufficient Token A balance');
      return;
    }
    if (tokenBId && userBalances[tokenBId] && parseFloat(tokenBAmount) > parseFloat(userBalances[tokenBId])) {
      toast.error('Insufficient Token B balance');
      return;
    }
    
    // Validate token associations
    if (tokenAId && !userAssociatedTokens.includes(tokenAId)) {
      toast.error('Token A not associated with your account');
      return;
    }
    if (tokenBId && !userAssociatedTokens.includes(tokenBId)) {
      toast.error('Token B not associated with your account');
      return;
    }
    
    // Validate approvals
    if (tokenAId && !approved[tokenAId]) {
      toast.error('Token A not approved for Router contract');
      return;
    }
    if (tokenBId && !approved[tokenBId]) {
      toast.error('Token B not approved for Router contract');
      return;
    }
  `;
  
  // Thêm validation trước handleAddLiquidity
  if (!createContent.includes('Enhanced validation for CONTRACT_REVERT_EXECUTED prevention')) {
    createContent = createContent.replace(
      /const handleAddLiquidity = async \(\) => \{/,
      `const handleAddLiquidity = async () => {${enhancedValidation}`
    );
    
    fs.writeFileSync(createPath, createContent);
    console.log('  ✅ Enhanced validation added to Create.tsx');
  } else {
    console.log('  ✅ Enhanced validation already exists');
  }
} else {
  console.log('  ❌ Create.tsx not found');
}

// 4. Thêm error handling chi tiết
console.log('');
console.log('🔍 4. Adding detailed error handling...');

const sdkPath2 = path.join(__dirname, 'src/sdk/sdk.ts');
if (fs.existsSync(sdkPath2)) {
  let sdkContent = fs.readFileSync(sdkPath2, 'utf8');
  
  // Thêm error handling chi tiết cho CONTRACT_REVERT_EXECUTED
  const errorHandling = `
    // Enhanced error handling for CONTRACT_REVERT_EXECUTED
    if (error && error.message && error.message.includes('CONTRACT_REVERT_EXECUTED')) {
      console.error('🔍 CONTRACT_REVERT_EXECUTED detailed analysis:', {
        error: error.message,
        transactionId: error.transactionId,
        receipt: error.receipt,
        gasUsed: error.gasUsed,
        gasLimit: error.gasLimit,
        contractAddress: error.contractAddress,
        functionName: error.functionName,
        parameters: error.parameters
      });
      
      // Provide specific suggestions based on error
      if (error.message.includes('Insufficient')) {
        throw new Error('Insufficient balance or allowance. Check token balances and approvals.');
      } else if (error.message.includes('Not associated')) {
        throw new Error('Token not associated. Please associate the token with your account.');
      } else if (error.message.includes('Invalid amount')) {
        throw new Error('Invalid token amount. Please check the amount and try again.');
      } else if (error.message.includes('Gas limit')) {
        throw new Error('Gas limit exceeded. Please try with a smaller amount or contact support.');
      } else {
        throw new Error('Contract execution failed. Please check token balances, approvals, and associations.');
      }
    }
  `;
  
  // Thêm error handling vào sendTransactionAndGetResponse
  if (!sdkContent.includes('Enhanced error handling for CONTRACT_REVERT_EXECUTED')) {
    sdkContent = sdkContent.replace(
      /catch \(error\) \{/,
      `catch (error) {${errorHandling}`
    );
    
    fs.writeFileSync(sdkPath2, sdkContent);
    console.log('  ✅ Enhanced error handling added to SDK');
  } else {
    console.log('  ✅ Enhanced error handling already exists');
  }
} else {
  console.log('  ❌ sdk/sdk.ts not found');
}

console.log('');
console.log('✅ Auto-fix completed!');
console.log('');
console.log('🎯 Summary of fixes:');
console.log('  • Gas limits increased to maximum safe values');
console.log('  • Enhanced validation for token amounts and balances');
console.log('  • Detailed error handling for CONTRACT_REVERT_EXECUTED');
console.log('  • Token association and approval checks');
console.log('');
console.log('🚀 Next steps:');
console.log('  1. Restart frontend to apply changes');
console.log('  2. Try adding liquidity again');
console.log('  3. Check browser console for detailed logs');
console.log('  4. If still failing, check HashScan for specific error details');