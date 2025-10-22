// Check Router contract state and configuration
const { Client, ContractCallQuery, ContractId, AccountId, PrivateKey } = require("@hashgraph/sdk");

async function checkRouterState() {
  console.log('🔍 CHECKING ROUTER CONTRACT STATE');
  console.log('');

  // Setup client
  const client = Client.forTestnet();
  const operatorId = AccountId.fromString("0.0.6175751");
  const operatorKey = PrivateKey.fromString("0xe3a79e534d40bf6b7e2bc4314ecc443ab42d5846852c58d9e676bc50150b8f24");
  
  client.setOperator(operatorId, operatorKey);

  const routerAddress = "0x00000000000000000000000000000000006c6592";
  const routerContractId = ContractId.fromEvmAddress(0, 0, routerAddress);

  try {
    console.log('📋 Router Contract Information:');
    console.log(`   Address: ${routerAddress}`);
    console.log(`   Contract ID: ${routerContractId.toString()}`);
    console.log('');

    // Check if Router contract exists and is callable
    console.log('🔍 Testing Router contract calls...');
    
    try {
      // Try to call a simple view function
      const factoryQuery = new ContractCallQuery()
        .setContractId(routerContractId)
        .setGas(100000)
        .setFunction('factory');

      const factoryResponse = await factoryQuery.execute(client);
      console.log('✅ Router contract is callable');
      console.log(`   Factory address: ${factoryResponse.getAddress(0).toString()}`);
    } catch (error) {
      console.log('❌ Router contract call failed:', error.message);
    }

    // Check Router contract balance
    try {
      const accountInfo = await new AccountId(0, 0, routerContractId.toSolidityAddress()).getInfo(client);
      console.log(`   Router balance: ${accountInfo.balance.toString()} tHBAR`);
    } catch (error) {
      console.log('❌ Could not get Router balance:', error.message);
    }

    console.log('');
    console.log('🔍 Checking Factory contract...');
    
    const factoryAddress = "0x00000000000000000000000000000000006c6590";
    const factoryContractId = ContractId.fromEvmAddress(0, 0, factoryAddress);
    
    try {
      const feeToQuery = new ContractCallQuery()
        .setContractId(factoryContractId)
        .setGas(100000)
        .setFunction('feeTo');

      const feeToResponse = await feeToQuery.execute(client);
      console.log('✅ Factory contract is callable');
      console.log(`   Fee To: ${feeToResponse.getAddress(0).toString()}`);
    } catch (error) {
      console.log('❌ Factory contract call failed:', error.message);
    }

    console.log('');
    console.log('🔍 Checking VSTA token...');
    
    const vstaTokenId = "0.0.7098743";
    
    try {
      const tokenInfo = await new TokenId(vstaTokenId).getInfo(client);
      console.log('✅ VSTA token exists');
      console.log(`   Symbol: ${tokenInfo.symbol}`);
      console.log(`   Name: ${tokenInfo.name}`);
      console.log(`   Decimals: ${tokenInfo.decimals}`);
      console.log(`   Total Supply: ${tokenInfo.totalSupply.toString()}`);
    } catch (error) {
      console.log('❌ VSTA token check failed:', error.message);
    }

    console.log('');
    console.log('🔍 Checking WHBAR token...');
    
    const whbarAddress = "0x00000000000000000000000000000000004340cb";
    const whbarTokenId = TokenId.fromEvmAddress(0, 0, whbarAddress);
    
    try {
      const whbarInfo = await whbarTokenId.getInfo(client);
      console.log('✅ WHBAR token exists');
      console.log(`   Symbol: ${whbarInfo.symbol}`);
      console.log(`   Name: ${whbarInfo.name}`);
      console.log(`   Decimals: ${whbarInfo.decimals}`);
    } catch (error) {
      console.log('❌ WHBAR token check failed:', error.message);
    }

  } catch (error) {
    console.error('❌ Error checking contract state:', error);
  } finally {
    client.close();
  }
}

// Import required classes
const { TokenId } = require("@hashgraph/sdk");

// Run the check
checkRouterState()
  .then(() => {
    console.log('🎉 Contract state check completed!');
    process.exit(0);
  })
  .catch((error) => {
    console.error('💥 Contract state check failed:', error);
    process.exit(1);
  });
