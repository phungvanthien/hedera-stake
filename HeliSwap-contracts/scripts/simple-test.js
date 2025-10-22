// Simple test script to check account and token status
const { Client, PrivateKey, AccountId } = require('@hashgraph/sdk');
require('dotenv').config();

async function simpleTest() {
  console.log('🧪 SIMPLE TEST - CHECKING ACCOUNT STATUS');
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

    // Test account balance
    console.log('💳 Testing account balance...');
    try {
      const accountBalance = await client.getAccountBalance(accountId);
      console.log(`   Balance: ${accountBalance.hbars.toString()} HBAR`);
    } catch (error) {
      console.log(`   Error: ${error.message}`);
    }
    console.log('');

    // Test VSTA token balance
    console.log('🪙 Testing VSTA token balance...');
    try {
      const vstaTokenId = AccountId.fromString('0.0.7098743');
      const vstaBalance = await client.getTokenBalance(vstaTokenId, accountId);
      console.log(`   VSTA Balance: ${vstaBalance} tokens`);
    } catch (error) {
      console.log(`   Error: ${error.message}`);
      console.log('   VSTA token may not be associated with account');
    }
    console.log('');

    // Test WHBAR token balance
    console.log('🪙 Testing WHBAR token balance...');
    try {
      const whbarTokenId = AccountId.fromString('0.0.4340cb');
      const whbarBalance = await client.getTokenBalance(whbarTokenId, accountId);
      console.log(`   WHBAR Balance: ${whbarBalance} tokens`);
    } catch (error) {
      console.log(`   Error: ${error.message}`);
      console.log('   WHBAR token may not be associated with account');
    }
    console.log('');

    console.log('📋 SUMMARY:');
    console.log('   • Account is accessible');
    console.log('   • Check token associations above');
    console.log('   • If tokens not associated, need to associate first');
    console.log('   • Then can proceed with liquidity operations');
    
  } catch (error) {
    console.log('❌ ERROR occurred:');
    console.log(`   ${error.message}`);
    console.log('');
    console.log('💡 Suggestion: Check private key and account ID');
  }
}

// Run the script
simpleTest()
  .then(() => {
    console.log('🏁 Script completed');
  })
  .catch((error) => {
    console.log('💥 Script failed:', error.message);
  });
