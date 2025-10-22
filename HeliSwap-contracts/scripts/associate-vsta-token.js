// Script to associate VSTA token with account
const { Client, PrivateKey, AccountId, TokenId, TokenAssociateTransaction } = require('@hashgraph/sdk');
require('dotenv').config();

async function associateVSTAToken() {
  console.log('🔗 ASSOCIATING VSTA TOKEN WITH ACCOUNT');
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

    // VSTA Token ID
    const VSTA_TOKEN_ID = '0.0.7098743';
    const vstaTokenId = TokenId.fromString(VSTA_TOKEN_ID);
    
    console.log('📋 Token Information:');
    console.log(`   VSTA Token ID: ${VSTA_TOKEN_ID}`);
    console.log('');

    // Create association transaction
    console.log('🔄 Creating token association transaction...');
    
    const associateTx = new TokenAssociateTransaction()
      .setAccountId(accountId)
      .setTokenIds([vstaTokenId])
      .freezeWith(client);

    console.log('✅ Transaction created');
    console.log('');

    // Execute transaction
    console.log('🚀 Executing token association...');
    console.log('   This may take a few minutes...');
    console.log('');

    const response = await associateTx.execute(client);
    const receipt = await response.getReceipt(client);
    
    console.log('🎉 SUCCESS! VSTA token associated successfully!');
    console.log('');
    console.log('📋 Transaction Details:');
    console.log(`   Transaction ID: ${response.transactionId.toString()}`);
    console.log(`   Status: ${receipt.status}`);
    console.log('');

    console.log('✅ VSTA token is now associated with your account');
    console.log('   You can now proceed with liquidity operations');
    
  } catch (error) {
    console.log('❌ ERROR occurred:');
    console.log(`   ${error.message}`);
    console.log('');
    
    if (error.message.includes('TOKEN_ALREADY_ASSOCIATED_TO_ACCOUNT')) {
      console.log('✅ VSTA token is already associated with account');
    } else if (error.message.includes('INSUFFICIENT_ACCOUNT_BALANCE')) {
      console.log('💡 Suggestion: Check HBAR balance for transaction fees');
    } else {
      console.log('💡 Suggestion: Check account permissions and token ID');
    }
  }
}

// Run the script
associateVSTAToken()
  .then(() => {
    console.log('🏁 Script completed');
  })
  .catch((error) => {
    console.log('💥 Script failed:', error.message);
  });
