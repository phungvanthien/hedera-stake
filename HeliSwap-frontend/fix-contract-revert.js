// Script để khắc phục CONTRACT_REVERT_EXECUTED
const fs = require('fs');
const path = require('path');

console.log('🔧 Fixing CONTRACT_REVERT_EXECUTED Error...');
console.log('');

// 1. Tăng gas limits trong constants
const constantsPath = path.join(__dirname, 'src/constants/index.ts');
if (fs.existsSync(constantsPath)) {
  let constantsContent = fs.readFileSync(constantsPath, 'utf8');
  
  // Tăng gas limits
  constantsContent = constantsContent.replace(
    /PROVIDE_LIQUIDITY:\s*\d+/g,
    'PROVIDE_LIQUIDITY: 3000000'
  );
  constantsContent = constantsContent.replace(
    /CREATE_POOL:\s*\d+/g,
    'CREATE_POOL: 10000000'
  );
  
  fs.writeFileSync(constantsPath, constantsContent);
  console.log('✅ Updated gas limits in constants/index.ts');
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
    'const finalGasLimit = poolExists ? 3000000 : 10000000;'
  );
  
  fs.writeFileSync(sdkPath, sdkContent);
  console.log('✅ Updated gas limits in sdk/sdk.ts');
} else {
  console.log('❌ sdk/sdk.ts not found');
}

// 3. Thêm validation cho token amounts
const createPath = path.join(__dirname, 'src/pages/Create.tsx');
if (fs.existsSync(createPath)) {
  let createContent = fs.readFileSync(createPath, 'utf8');
  
  // Thêm validation trước khi gửi transaction
  const validationCode = `
    // Enhanced validation before transaction
    if (tokenAAmount && parseFloat(tokenAAmount) <= 0) {
      toast.error('Token A amount must be greater than 0');
      return;
    }
    if (tokenBAmount && parseFloat(tokenBAmount) <= 0) {
      toast.error('Token B amount must be greater than 0');
      return;
    }
    if (tokenAAmount && parseFloat(tokenAAmount) < 0.001) {
      toast.error('Token A amount too small (minimum 0.001)');
      return;
    }
    if (tokenBAmount && parseFloat(tokenBAmount) < 0.001) {
      toast.error('Token B amount too small (minimum 0.001)');
      return;
    }
  `;
  
  // Tìm vị trí để thêm validation
  if (createContent.includes('// Enhanced validation before transaction')) {
    console.log('✅ Validation already exists in Create.tsx');
  } else {
    // Thêm validation trước handleAddLiquidity
    createContent = createContent.replace(
      /const handleAddLiquidity = async \(\) => \{/,
      `const handleAddLiquidity = async () => {${validationCode}`
    );
    
    fs.writeFileSync(createPath, createContent);
    console.log('✅ Added validation to Create.tsx');
  }
} else {
  console.log('❌ Create.tsx not found');
}

console.log('');
console.log('🎯 Summary of fixes applied:');
console.log('1. ✅ Increased gas limits: PROVIDE_LIQUIDITY=3M, CREATE_POOL=10M');
console.log('2. ✅ Updated SDK gas limits: 3M for existing pools, 10M for new pools');
console.log('3. ✅ Added amount validation: minimum 0.001 tokens');
console.log('');
console.log('🚀 Next steps:');
console.log('1. Restart frontend to apply changes');
console.log('2. Try adding liquidity again');
console.log('3. Check browser console for detailed logs');
console.log('4. If still failing, check token balances and approvals');
