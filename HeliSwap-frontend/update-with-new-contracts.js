// Script để cập nhật frontend với contract addresses mới
const fs = require('fs');
const path = require('path');

console.log('🔄 Updating frontend with new contract addresses...');
console.log('');

// New contract addresses from redeployment
const newAddresses = {
  factory: "0x00000000000000000000000000000000006c6590",
  router: "0x00000000000000000000000000000000006c6592",
  whbar: "0x00000000000000000000000000000000004340cb",
  feeToSetter: "0x00000000000000000000000000000000005e3c07",
  vstaTokenId: "0.0.7098743",
  vstaTokenAddress: "0x00000000000000000000000000000000006c5177",
  userAccount: "0.0.6175751"
};

console.log('📋 New Contract Addresses:');
console.log(`  Factory: ${newAddresses.factory}`);
console.log(`  Router: ${newAddresses.router}`);
console.log(`  WHBAR: ${newAddresses.whbar}`);
console.log(`  VSTA Token ID: ${newAddresses.vstaTokenId}`);
console.log(`  VSTA Token Address: ${newAddresses.vstaTokenAddress}`);
console.log('');

// 1. Update .env file
console.log('🔧 1. Updating .env file...');
const envPath = path.join(__dirname, '.env');
if (fs.existsSync(envPath)) {
  let envContent = fs.readFileSync(envPath, 'utf8');
  
  // Update contract addresses
  envContent = envContent.replace(
    /REACT_APP_ROUTER_ADDRESS=.*/g,
    `REACT_APP_ROUTER_ADDRESS=${newAddresses.router}`
  );
  
  envContent = envContent.replace(
    /REACT_APP_WHBAR_ADDRESS=.*/g,
    `REACT_APP_WHBAR_ADDRESS=${newAddresses.whbar}`
  );
  
  envContent = envContent.replace(
    /REACT_APP_VSTA_TOKEN_ADDRESS=.*/g,
    `REACT_APP_VSTA_TOKEN_ADDRESS=${newAddresses.vstaTokenAddress}`
  );
  
  envContent = envContent.replace(
    /REACT_APP_VSTA_TOKEN_ID=.*/g,
    `REACT_APP_VSTA_TOKEN_ID=${newAddresses.vstaTokenId}`
  );
  
  // Add Router Account ID
  if (!envContent.includes('REACT_APP_ROUTER_ACCOUNT_ID')) {
    envContent += `\n# Router Account ID for approvals\nREACT_APP_ROUTER_ACCOUNT_ID=0.0.7098748\n`;
  }
  
  fs.writeFileSync(envPath, envContent);
  console.log('✅ Updated .env file with new contract addresses');
} else {
  console.log('❌ .env file not found');
}

// 2. Update token list
console.log('🔧 2. Updating token list...');
const tokenListPath = path.join(__dirname, 'src/token-list/testnet.tokenlist.json');
if (fs.existsSync(tokenListPath)) {
  const tokenList = JSON.parse(fs.readFileSync(tokenListPath, 'utf8'));
  
  // Update WHBAR address
  const whbarToken = tokenList.tokens.find(token => token.symbol === 'WHBAR');
  if (whbarToken) {
    whbarToken.address = newAddresses.whbar;
    console.log('✅ Updated WHBAR address in token list');
  }
  
  // Update VSTA token
  const vstaToken = tokenList.tokens.find(token => token.symbol === 'VSTA');
  if (vstaToken) {
    vstaToken.address = newAddresses.vstaTokenAddress;
    console.log('✅ Updated VSTA token address in token list');
  }
  
  fs.writeFileSync(tokenListPath, JSON.stringify(tokenList, null, 2));
  console.log('✅ Updated token list');
} else {
  console.log('❌ token list not found');
}

// 3. Create integration summary
console.log('🔧 3. Creating integration summary...');
const integrationSummary = {
  "redeployment": {
    "timestamp": new Date().toISOString(),
    "reason": "Fix Router-VSTA token association issues",
    "status": "completed"
  },
  "contracts": {
    "factory": newAddresses.factory,
    "router": newAddresses.router,
    "whbar": newAddresses.whbar,
    "feeToSetter": newAddresses.feeToSetter
  },
  "tokens": {
    "vsta": {
      "id": newAddresses.vstaTokenId,
      "address": newAddresses.vstaTokenAddress,
      "symbol": "VSTA",
      "name": "Vista Token",
      "decimals": 3
    }
  },
  "associations": {
    "routerVSTA": "pending", // Needs manual association
    "userVSTA": "completed"
  },
  "nextSteps": [
    "Associate VSTA token with new Router contract",
    "Restart frontend",
    "Test adding VSTA/WHBAR liquidity",
    "Verify all operations work correctly"
  ]
};

fs.writeFileSync(path.join(__dirname, 'REDEPLOYMENT_SUMMARY.json'), JSON.stringify(integrationSummary, null, 2));
console.log('✅ Created REDEPLOYMENT_SUMMARY.json');

// 4. Create manual association guide
console.log('🔧 4. Creating manual association guide...');
const associationGuide = `
# 🔗 Manual VSTA-Router Association Guide

## Problem
New Router contract (${newAddresses.router}) needs to be associated with VSTA token (${newAddresses.vstaTokenId}).

## Solution
Associate VSTA token with new Router contract manually.

## Steps

### Step 1: Get Router Account ID
Router EVM Address: ${newAddresses.router}
Router Account ID: 0.0.7098748 (convert from EVM address)

### Step 2: Associate VSTA Token
1. Open HashPack wallet
2. Go to VSTA token (${newAddresses.vstaTokenId})
3. Look for "Associate" or "Add Token" option
4. Associate with Router Account ID: 0.0.7098748
5. Confirm transaction

### Step 3: Verify Association
1. Go to: https://hashscan.io/testnet/account/0.0.7098748
2. Look for VSTA token (${newAddresses.vstaTokenId}) in token list
3. If found, association is successful

### Step 4: Test Liquidity
1. Restart frontend: yarn start:http
2. Go to: http://localhost:3000/create
3. Select VSTA and WHBAR tokens
4. Try adding liquidity
5. Should work without errors

## Expected Results
- VSTA token associated with Router contract
- Liquidity operations work correctly
- No more "[object Object]" errors
- Successful VSTA/WHBAR pool creation
`;

fs.writeFileSync(path.join(__dirname, 'MANUAL_ASSOCIATION_GUIDE.md'), associationGuide);
console.log('✅ Created MANUAL_ASSOCIATION_GUIDE.md');

console.log('');
console.log('✅ Frontend updated with new contract addresses!');
console.log('');
console.log('📋 Summary:');
console.log('  • .env file updated with new addresses');
console.log('  • Token list updated');
console.log('  • Integration summary created');
console.log('  • Manual association guide created');
console.log('');
console.log('🎯 Next Steps:');
console.log('  1. Associate VSTA token with new Router contract');
console.log('  2. Restart frontend: yarn start:http');
console.log('  3. Test adding VSTA/WHBAR liquidity');
console.log('  4. Verify all operations work correctly');
console.log('');
console.log('📁 Files Created:');
console.log('  • REDEPLOYMENT_SUMMARY.json - Integration summary');
console.log('  • MANUAL_ASSOCIATION_GUIDE.md - Association guide');
console.log('');
console.log('🔗 Manual Association Required:');
console.log('  • VSTA Token ID: 0.0.7098743');
console.log('  • Router Account ID: 0.0.7098748');
console.log('  • Follow MANUAL_ASSOCIATION_GUIDE.md');
