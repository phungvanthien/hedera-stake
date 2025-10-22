// Script to directly add liquidity with 5000 VSTA : 50 HBAR using private key
const { Client, PrivateKey, AccountId, TokenId, ContractExecuteTransaction, ContractFunctionParameters } = require('@hashgraph/sdk');
require('dotenv').config();

async function directAddLiquidity() {
  console.log('🚀 DIRECT ADD LIQUIDITY: 5000 VSTA : 50 HBAR');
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

    // Contract addresses from deployment
    const ROUTER_ADDRESS = '0x00000000000000000000000000000000006c6592';
    const VSTA_TOKEN_ID = '0.0.7098743';
    const WHBAR_ADDRESS = '0x00000000000000000000000000000000004340cb';
    
    console.log('📋 Contract Information:');
    console.log(`   Router: ${ROUTER_ADDRESS}`);
    console.log(`   VSTA Token: ${VSTA_TOKEN_ID}`);
    console.log(`   WHBAR: ${WHBAR_ADDRESS}`);
    console.log('');

    // Convert VSTA Token ID to EVM address
    const vstaTokenId = TokenId.fromString(VSTA_TOKEN_ID);
    const vstaTokenAddress = vstaTokenId.toSolidityAddress();
    
    console.log('🔄 Token Addresses:');
    console.log(`   VSTA EVM Address: ${vstaTokenAddress}`);
    console.log(`   WHBAR Address: ${WHBAR_ADDRESS}`);
    console.log('');

    // Amounts: 5000 VSTA : 50 HBAR
    const vstaAmount = 5000; // 5000 VSTA (with 3 decimals = 5000000)
    const hbarAmount = 50; // 50 HBAR (with 8 decimals = 5000000000)
    
    console.log('💰 Liquidity Amounts:');
    console.log(`   VSTA: ${vstaAmount} tokens`);
    console.log(`   HBAR: ${hbarAmount} HBAR`);
    console.log('');

    // Check account balance
    try {
      const accountBalance = await client.getAccountBalance(accountId);
      console.log(`💳 Account Balance: ${accountBalance.hbars.toString()} HBAR`);
    } catch (error) {
      console.log('⚠️ Could not check account balance');
    }
    console.log('');

    // Check VSTA token balance
    try {
      const vstaBalance = await client.getTokenBalance(vstaTokenId, accountId);
      console.log(`🪙 VSTA Balance: ${vstaBalance} tokens`);
    } catch (error) {
      console.log('❌ VSTA token not associated with account');
      console.log('   Need to associate VSTA token first');
      return;
    }
    console.log('');

    // Create addLiquidity transaction
    console.log('🔄 Creating addLiquidity transaction...');
    
    const addLiquidityTx = new ContractExecuteTransaction()
      .setContractId(ROUTER_ADDRESS)
      .setGas(10000000) // 10M gas
      .setFunction('addLiquidity', 
        ContractFunctionParameters.new()
          .addAddress(vstaTokenAddress) // tokenA
          .addAddress(WHBAR_ADDRESS) // tokenB
          .addUint256(vstaAmount * 1000) // amountADesired (with 3 decimals)
          .addUint256(hbarAmount * 100000000) // amountBDesired (with 8 decimals)
          .addUint256(vstaAmount * 1000) // amountAMin
          .addUint256(hbarAmount * 100000000) // amountBMin
          .addAddress(accountId.toSolidityAddress()) // to
          .addUint256(Math.floor(Date.now() / 1000) + 1800) // deadline (30 minutes)
      );

    console.log('✅ Transaction created');
    console.log('');

    // Execute transaction
    console.log('🚀 Executing addLiquidity transaction...');
    console.log('   This may take a few minutes...');
    console.log('');

    const response = await addLiquidityTx.execute(client);
    const receipt = await response.getReceipt(client);
    
    console.log('🎉 SUCCESS! Liquidity added successfully!');
    console.log('');
    console.log('📋 Transaction Details:');
    console.log(`   Transaction ID: ${response.transactionId.toString()}`);
    console.log(`   Status: ${receipt.status}`);
    console.log(`   Gas Used: ${receipt.gasUsed}`);
    console.log('');

    // Get LP token address from receipt
    if (receipt.contractFunctionResult) {
      console.log('🔗 LP Token Information:');
      console.log(`   LP Token Address: ${receipt.contractFunctionResult.getAddress(0)}`);
      console.log(`   LP Token Amount: ${receipt.contractFunctionResult.getUint256(1)}`);
      console.log('');
    }

    console.log('✅ Pool created successfully!');
    console.log('   You can now use this pool for trading and staking');
    
  } catch (error) {
    console.log('❌ ERROR occurred:');
    console.log(`   ${error.message}`);
    console.log('');
    
    if (error.message.includes('INSUFFICIENT_TOKEN_BALANCE')) {
      console.log('💡 Suggestion: Check VSTA token balance');
    } else if (error.message.includes('INSUFFICIENT_ACCOUNT_BALANCE')) {
      console.log('💡 Suggestion: Check HBAR balance');
    } else if (error.message.includes('TOKEN_NOT_ASSOCIATED_TO_ACCOUNT')) {
      console.log('💡 Suggestion: Associate VSTA token with account');
    } else if (error.message.includes('INSUFFICIENT_ALLOWANCE')) {
      console.log('💡 Suggestion: Approve VSTA token for Router contract');
    } else {
      console.log('💡 Suggestion: Check all token associations and approvals');
    }
  }
}

// Run the script
directAddLiquidity()
  .then(() => {
    console.log('🏁 Script completed');
  })
  .catch((error) => {
    console.log('💥 Script failed:', error.message);
  });
