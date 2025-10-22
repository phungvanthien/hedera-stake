// Create VSTA/WHBAR pool directly through Factory contract
const { Client, ContractExecuteTransaction, ContractFunctionParameters, ContractId, AccountId, PrivateKey, Hbar } = require("@hashgraph/sdk");

async function createPoolDirectly() {
  console.log('🏭 CREATING VSTA/WHBAR POOL DIRECTLY');
  console.log('');

  // Setup client
  const client = Client.forTestnet();
  const operatorId = AccountId.fromString("0.0.6175751");
  const operatorKey = PrivateKey.fromString("0xe3a79e534d40bf6b7e2bc4314ecc443ab42d5846852c58d9e676bc50150b8f24");
  
  client.setOperator(operatorId, operatorKey);

  const factoryAddress = "0x00000000000000000000000000000000006c6590";
  const factoryContractId = ContractId.fromEvmAddress(0, 0, factoryAddress);
  const vstaTokenId = "0.0.7098743";
  const whbarAddress = "0x00000000000000000000000000000000004340cb";

  try {
    console.log('📋 Pool Creation Information:');
    console.log(`   Factory Address: ${factoryAddress}`);
    console.log(`   VSTA Token ID: ${vstaTokenId}`);
    console.log(`   WHBAR Address: ${whbarAddress}`);
    console.log('');

    // Step 1: Create the pair through Factory
    console.log('🔧 Step 1: Creating VSTA/WHBAR pair through Factory...');
    
    const createPairTx = new ContractExecuteTransaction()
      .setContractId(factoryContractId)
      .setGas(2000000)
      .setFunction(
        'createPair',
        new ContractFunctionParameters()
          .addAddress(whbarAddress) // tokenA (WHBAR)
          .addAddress(vstaTokenId)  // tokenB (VSTA)
      );

    console.log('   Executing createPair transaction...');
    const createPairResponse = await createPairTx.execute(client);
    const createPairReceipt = await createPairResponse.getReceipt(client);
    
    if (createPairReceipt.status.toString() === 'SUCCESS') {
      console.log('✅ Pair created successfully!');
      console.log(`   Transaction ID: ${createPairResponse.transactionId.toString()}`);
      console.log(`   Gas Used: ${createPairReceipt.gasUsed}`);
      
      // Get the pair address from the event
      const pairAddress = createPairReceipt.contractFunctionResult.getAddress(0);
      console.log(`   Pair Address: ${pairAddress.toString()}`);
      
      return pairAddress.toString();
    } else {
      console.log('❌ Pair creation failed:', createPairReceipt.status.toString());
      return null;
    }

  } catch (error) {
    console.error('❌ Error creating pool:', error);
    
    if (error.message.includes('PAIR_EXISTS')) {
      console.log('💡 Pair already exists, trying to get existing pair address...');
      
      // Try to get existing pair address
      try {
        const getPairTx = new ContractExecuteTransaction()
          .setContractId(factoryContractId)
          .setGas(100000)
          .setFunction(
            'getPair',
            new ContractFunctionParameters()
              .addAddress(whbarAddress)
              .addAddress(vstaTokenId)
          );

        const getPairResponse = await getPairTx.execute(client);
        const getPairReceipt = await getPairResponse.getReceipt(client);
        
        if (getPairReceipt.status.toString() === 'SUCCESS') {
          const pairAddress = getPairReceipt.contractFunctionResult.getAddress(0);
          console.log(`✅ Existing pair found: ${pairAddress.toString()}`);
          return pairAddress.toString();
        }
      } catch (getPairError) {
        console.log('❌ Could not get existing pair:', getPairError.message);
      }
    }
    
    return null;
  } finally {
    client.close();
  }
}

// Run the pool creation
createPoolDirectly()
  .then((pairAddress) => {
    if (pairAddress) {
      console.log('');
      console.log('🎉 Pool creation completed!');
      console.log(`   Pair Address: ${pairAddress}`);
      console.log('');
      console.log('📋 Next Steps:');
      console.log('   1. Use this pair address in frontend');
      console.log('   2. Try adding liquidity to existing pair');
      console.log('   3. Check if CONTRACT_REVERT_EXECUTED is resolved');
    } else {
      console.log('');
      console.log('❌ Pool creation failed');
      console.log('   Try alternative approaches');
    }
    process.exit(0);
  })
  .catch((error) => {
    console.error('💥 Pool creation failed:', error);
    process.exit(1);
  });
