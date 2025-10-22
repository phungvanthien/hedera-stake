// Script to directly create VSTA/HBAR pool using Factory contract
const { Client, PrivateKey, AccountId, ContractExecuteTransaction, ContractFunctionParameters } = require('@hashgraph/sdk');
require('dotenv').config();

async function createPoolDirect() {
  console.log('🏭 CREATING VSTA/HBAR POOL DIRECTLY');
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
    const FACTORY_ADDRESS = '0.0.7098744'; // Factory Account ID
    const VSTA_TOKEN_ID = '0.0.7098743';
    const WHBAR_ADDRESS = '0x00000000000000000000000000000000004340cb';
    
    console.log('📋 Contract Information:');
    console.log(`   Factory: ${FACTORY_ADDRESS}`);
    console.log(`   VSTA Token: ${VSTA_TOKEN_ID}`);
    console.log(`   WHBAR: ${WHBAR_ADDRESS}`);
    console.log('');

    // Convert VSTA Token ID to EVM address
    const vstaTokenId = AccountId.fromString(VSTA_TOKEN_ID);
    const vstaTokenAddress = vstaTokenId.toSolidityAddress();
    
    console.log('🔄 Token Addresses:');
    console.log(`   VSTA EVM Address: ${vstaTokenAddress}`);
    console.log(`   WHBAR Address: ${WHBAR_ADDRESS}`);
    console.log('');

    // Create createPair transaction
    console.log('🔄 Creating createPair transaction...');
    
    const createPairTx = new ContractExecuteTransaction()
      .setContractId(FACTORY_ADDRESS)
      .setGas(5000000) // 5M gas
      .setFunction('createPair', 
        ContractFunctionParameters.new()
          .addAddress(vstaTokenAddress) // tokenA
          .addAddress(WHBAR_ADDRESS) // tokenB
      );

    console.log('✅ Transaction created');
    console.log('');

    // Execute transaction
    console.log('🚀 Executing createPair transaction...');
    console.log('   This may take a few minutes...');
    console.log('');

    const response = await createPairTx.execute(client);
    const receipt = await response.getReceipt(client);
    
    console.log('🎉 SUCCESS! Pool created successfully!');
    console.log('');
    console.log('📋 Transaction Details:');
    console.log(`   Transaction ID: ${response.transactionId.toString()}`);
    console.log(`   Status: ${receipt.status}`);
    console.log(`   Gas Used: ${receipt.gasUsed}`);
    console.log('');

    // Get pair address from receipt
    if (receipt.contractFunctionResult) {
      const pairAddress = receipt.contractFunctionResult.getAddress(0);
      console.log('🔗 Pool Information:');
      console.log(`   Pair Address: ${pairAddress}`);
      console.log('');
    }

    console.log('✅ VSTA/HBAR pool created successfully!');
    console.log('   You can now add liquidity to this pool');
    
  } catch (error) {
    console.log('❌ ERROR occurred:');
    console.log(`   ${error.message}`);
    console.log('');
    
    if (error.message.includes('PAIR_ALREADY_EXISTS')) {
      console.log('✅ Pool already exists');
      console.log('   You can proceed with adding liquidity');
    } else if (error.message.includes('INVALID_SIGNATURE')) {
      console.log('💡 Suggestion: Check private key and account permissions');
    } else if (error.message.includes('INSUFFICIENT_ACCOUNT_BALANCE')) {
      console.log('💡 Suggestion: Check HBAR balance for transaction fees');
    } else {
      console.log('💡 Suggestion: Check all token associations and approvals');
    }
  }
}

// Run the script
createPoolDirect()
  .then(() => {
    console.log('🏁 Script completed');
  })
  .catch((error) => {
    console.log('💥 Script failed:', error.message);
  });
