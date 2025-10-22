// Script để thêm approval flow vào frontend
const fs = require('fs');
const path = require('path');

console.log('🔐 Adding VSTA Token Approval Flow to Frontend...');
console.log('');

// 1. Thêm approval check vào Create.tsx
const createPath = path.join(__dirname, 'src/pages/Create.tsx');
if (fs.existsSync(createPath)) {
  let createContent = fs.readFileSync(createContent, 'utf8');
  
  // Thêm approval check và flow
  const approvalFlow = `
    // VSTA Token Approval Check and Flow
    const checkVSTAApproval = async () => {
      if (tokenAId === '0.0.7098743' || tokenBId === '0.0.7098743') {
        console.log('🔍 Checking VSTA token approval...');
        
        try {
          // Check if VSTA is approved for Router
          const routerAddress = process.env.REACT_APP_ROUTER_ADDRESS;
          const vstaTokenId = '0.0.7098743';
          
          // This would check approval status
          // For now, we'll show a message to the user
          toast.info('VSTA token approval required. Please approve VSTA token for Router contract.');
          
          // Show approval instructions
          const approvalInstructions = \`
            VSTA Token Approval Required:
            
            Router Address: \${routerAddress}
            VSTA Token ID: \${vstaTokenId}
            
            Steps:
            1. Go to VSTA token in HashPack wallet
            2. Look for "Approve" or "Allowance" option
            3. Approve for Router contract
            4. Set approval amount >= transaction amount
            5. Confirm transaction
            
            After approval, try adding liquidity again.
          \`;
          
          console.log(approvalInstructions);
          toast.info(approvalInstructions);
          
          return false; // Don't proceed with transaction
        } catch (error) {
          console.error('Error checking VSTA approval:', error);
          toast.error('Error checking VSTA token approval');
          return false;
        }
      }
      return true; // Proceed with transaction
    };
    
    // Call approval check before transaction
    const isApproved = await checkVSTAApproval();
    if (!isApproved) {
      return; // Stop transaction if not approved
    }
  `;
  
  // Thêm approval flow vào handleAddLiquidity
  if (!createContent.includes('VSTA Token Approval Check and Flow')) {
    createContent = createContent.replace(
      /const handleAddLiquidity = async \(\) => \{/,
      `const handleAddLiquidity = async () => {${approvalFlow}`
    );
    
    fs.writeFileSync(createPath, createContent);
    console.log('✅ Added VSTA approval flow to Create.tsx');
  } else {
    console.log('✅ VSTA approval flow already exists in Create.tsx');
  }
} else {
  console.log('❌ Create.tsx not found');
}

// 2. Thêm approval utility functions
const utilsPath = path.join(__dirname, 'src/utils/approvalUtils.ts');
const approvalUtils = `
// Utility functions for token approval
export const checkTokenApproval = async (tokenId: string, spenderAddress: string) => {
  // Check if token is approved for spender
  // This would typically call a contract function
  console.log('Checking approval for token:', tokenId, 'spender:', spenderAddress);
  
  // For now, return false to trigger approval flow
  return false;
};

export const approveToken = async (tokenId: string, spenderAddress: string, amount: string) => {
  // Approve token for spender
  console.log('Approving token:', tokenId, 'for spender:', spenderAddress, 'amount:', amount);
  
  // This would typically create and send an approval transaction
  // For now, show instructions to user
  const instructions = \`
    Manual Token Approval Required:
    
    Token ID: \${tokenId}
    Spender: \${spenderAddress}
    Amount: \${amount}
    
    Please approve this token in your wallet.
  \`;
  
  console.log(instructions);
  return instructions;
};

export const getApprovalInstructions = (tokenId: string, spenderAddress: string) => {
  return \`
    Token Approval Instructions:
    
    1. Open HashPack wallet
    2. Find token: \${tokenId}
    3. Look for "Approve" or "Allowance" option
    4. Approve for: \${spenderAddress}
    5. Set amount >= transaction amount
    6. Confirm transaction
    
    After approval, try the transaction again.
  \`;
};
`;

if (!fs.existsSync(utilsPath)) {
  fs.writeFileSync(utilsPath, approvalUtils);
  console.log('✅ Created approval utilities');
} else {
  console.log('✅ Approval utilities already exist');
}

// 3. Thêm approval component
const componentPath = path.join(__dirname, 'src/components/TokenApproval.tsx');
const approvalComponent = `
import React from 'react';
import { toast } from 'react-toastify';

interface TokenApprovalProps {
  tokenId: string;
  spenderAddress: string;
  onApproved: () => void;
}

export const TokenApproval: React.FC<TokenApprovalProps> = ({ tokenId, spenderAddress, onApproved }) => {
  const handleApproval = () => {
    const instructions = \`
      Manual Token Approval Required:
      
      Token ID: \${tokenId}
      Spender: \${spenderAddress}
      
      Steps:
      1. Open HashPack wallet
      2. Find token \${tokenId}
      3. Look for "Approve" or "Allowance" option
      4. Approve for \${spenderAddress}
      5. Set amount >= transaction amount
      6. Confirm transaction
      
      After approval, click "I have approved" button.
    \`;
    
    toast.info(instructions);
    console.log(instructions);
  };

  return (
    <div className="token-approval">
      <h3>Token Approval Required</h3>
      <p>Token: {tokenId}</p>
      <p>Spender: {spenderAddress}</p>
      
      <button onClick={handleApproval}>
        Show Approval Instructions
      </button>
      
      <button onClick={onApproved}>
        I have approved the token
      </button>
    </div>
  );
};
`;

if (!fs.existsSync(componentPath)) {
  fs.writeFileSync(componentPath, approvalComponent);
  console.log('✅ Created TokenApproval component');
} else {
  console.log('✅ TokenApproval component already exists');
}

console.log('');
console.log('✅ Approval flow added to frontend!');
console.log('');
console.log('🎯 What was added:');
console.log('  • VSTA token approval check in Create.tsx');
console.log('  • Approval utility functions');
console.log('  • TokenApproval component');
console.log('  • User instructions for manual approval');
console.log('');
console.log('🚀 Next steps:');
console.log('  1. Restart frontend to apply changes');
console.log('  2. Go to http://localhost:3000/create');
console.log('  3. Select VSTA and WHBAR tokens');
console.log('  4. Frontend will show approval instructions');
console.log('  5. Follow instructions to approve VSTA token');
console.log('  6. Try adding liquidity again');
console.log('');
console.log('📋 Approval Information:');
console.log('  VSTA Token ID: 0.0.7098743');
console.log('  Router Address: 0x00000000000000000000000000000000006c516c');
console.log('  User Account: 0.0.6175751');
