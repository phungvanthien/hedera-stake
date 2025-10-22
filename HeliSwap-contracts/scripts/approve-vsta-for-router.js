// Script to approve VSTA token for Router contract
const { Client, PrivateKey, AccountId, TokenId, TokenGrantKycTransaction, TokenApproveTransaction } = require('@hashgraph/sdk');
require('dotenv').config();

async function approveVSTAForRouter() {
  console.log('✅ APPROVING VSTA TOKEN FOR ROUTER CONTRACT');
  console.log('');

  try {
    // Initialize client
    const client = Client.forTestnet();
    const privateKey = PrivateKey.fromString(process.env.HEDERA_PRIVATE_KEY);
    const accountId = AccountId.fromString(process.env.HEDERA_ACCOUNT_ID);
    
    client.setOperator(accountId, privateKey);
    
    console.log('✅ Client initialized');
    console.log(`   Account ID: ${accountId.toString()}`);
    console.log('');

    // Contract addresses
    const ROUTER_ADDRESS = '0x00000000000000000000000000000000006c6592';
    const VSTA_TOKEN_ID = '0.0.7098743';
    const vstaTokenId = TokenId.fromString(VSTA_TOKEN_ID);
    
    console.log('📋 Contract Information:');
    console.log(`   Router: ${ROUTER_ADDRESS}`);
    console.log(`   VSTA Token: ${VSTA_TOKEN_ID}`);
    console.log('');

    // Amount to approve: 5000 VSTA (with 3 decimals = 5000000)
    const approveAmount = 5000 * 1000; // 5000000 (3 decimals)
    
    console.log('💰 Approval Amount:');
    console.log(`   VSTA: ${approveAmount} (with decimals)`);
    console.log('');

    // Create approval transaction
    console.log('🔄 Creating token approval transaction...');
    
    const approveTx = new TokenApproveTransaction()
      .setTokenId(vstaTokenId)
      .setAccountId(accountId)
      .setSpenderAccountId(ROUTER_ADDRESS)
      .setAmount(approveAmount)
      .freezeWith(client);

    console.log('✅ Transaction created');
    console.log('');

    // Execute transaction
    console.log('🚀 Executing token approval...');
    console.log('   This may take a few minutes...');
    console.log('');

    const response = await approveTx.execute(client);
    const receipt = await response.getReceipt(client);
    
    console.log('🎉 SUCCESS! VSTA token approved for Router!');
    console.log('');
    console.log('📋 Transaction Details:');
    console.log(`   Transaction ID: ${response.transactionId.toString()}`);
    console.log(`   Status: ${receipt.status}`);
    console.log('');

    console.log('✅ VSTA token is now approved for Router contract');
    console.log('   You can now proceed with liquidity operations');
    
  } catch (error) {
    console.log('❌ ERROR occurred:');
    console.log(`   ${error.message}`);
    console.log('');
    
    if (error.message.includes('TOKEN_NOT_ASSOCIATED_TO_ACCOUNT')) {
      console.log('💡 Suggestion: Associate VSTA token with account first');
    } else if (error.message.includes('INSUFFICIENT_TOKEN_BALANCE')) {
      console.log('💡 Suggestion: Check VSTA token balance');
    } else if (error.message.includes('INVALID_SIGNATURE')) {
      console.log('💡 Suggestion: Check private key and account permissions');
    } else {
      console.log('💡 Suggestion: Check all token associations and approvals');
    }
  }
}

// Run the script
approveVSTAForRouter()
  .then(() => {
    console.log('🏁 Script completed');
  })
  .catch((error) => {
    console.log('💥 Script failed:', error.message);
  });
