// Alternative approach for VSTA-Router association
const { Client, TokenAssociateTransaction, PrivateKey, AccountId, TokenId, ContractExecuteTransaction, ContractId } = require("@hashgraph/sdk");

async function alternativeAssociation() {
  console.log("🔄 Trying alternative association approach...");

  // Setup client
  const client = Client.forTestnet();
  const operatorId = AccountId.fromString("0.0.6175751");
  const operatorKey = PrivateKey.fromString("0xe3a79e534d40bf6b7e2bc4314ecc443ab42d5846852c58d9e676bc50150b8f24");
  
  client.setOperator(operatorId, operatorKey);

  const routerAddress = "0x00000000000000000000000000000000006c6592";
  const vstaTokenId = "0.0.7098743";

  try {
    console.log("📋 Alternative Association Information:");
    console.log(`  Router Address: ${routerAddress}`);
    console.log(`  VSTA Token ID: ${vstaTokenId}`);
    console.log(`  User Account: 0.0.6175751`);
    console.log("");

    // Method 1: Try to associate VSTA with user account first
    console.log("👤 Method 1: Associating VSTA with user account...");
    try {
      const userAccount = AccountId.fromString("0.0.6175751");
      const vstaToken = TokenId.fromString(vstaTokenId);

      const userAssociateTx = new TokenAssociateTransaction()
        .setAccountId(userAccount)
        .setTokenIds([vstaToken])
        .setMaxTransactionFee(50000000); // 0.5 HBAR

      const userAssociateResponse = await userAssociateTx.execute(client);
      const userAssociateReceipt = await userAssociateResponse.getReceipt(client);
      
      console.log("✅ VSTA token associated with user account!");
      console.log(`   Status: ${userAssociateReceipt.status.toString()}`);
      console.log(`   Transaction ID: ${userAssociateResponse.transactionId.toString()}`);
    } catch (error) {
      if (error.message && error.message.includes('TOKEN_ALREADY_ASSOCIATED')) {
        console.log("✅ VSTA token already associated with user account");
      } else {
        console.log("❌ User association failed:", error.message || error);
        throw error;
      }
    }
    console.log("");

    // Method 2: Try to use Router contract to associate itself
    console.log("🏭 Method 2: Using Router contract to associate VSTA...");
    try {
      const routerContractId = ContractId.fromEvmAddress(0, 0, routerAddress);
      const vstaToken = TokenId.fromString(vstaTokenId);

      // Try to call a function on Router contract to associate VSTA
      const associateTx = new ContractExecuteTransaction()
        .setContractId(routerContractId)
        .setGas(2000000)
        .setFunction(
          'associateToken',
          new ContractFunctionParameters()
            .addTokenId(vstaToken)
        );

      const associateResponse = await associateTx.execute(client);
      const associateReceipt = await associateResponse.getReceipt(client);
      
      console.log("✅ Router contract associated VSTA token!");
      console.log(`   Status: ${associateReceipt.status.toString()}`);
      console.log(`   Transaction ID: ${associateResponse.transactionId.toString()}`);
    } catch (error) {
      console.log("❌ Router contract association failed:", error.message || error);
      console.log("   This is expected - Router contract may not have associateToken function");
    }
    console.log("");

    // Method 3: Check current association status
    console.log("🔍 Method 3: Checking current association status...");
    try {
      const routerAccountId = AccountId.fromEvmAddress(0, 0, routerAddress);
      console.log(`   Router Account ID: ${routerAccountId.toString()}`);
      console.log(`   VSTA Token ID: ${vstaTokenId}`);
      console.log("");
      console.log("📋 Manual Verification Required:");
      console.log("   1. Go to: https://hashscan.io/testnet/account/0.0.7098748");
      console.log("   2. Look for VSTA token (0.0.7098743) in token list");
      console.log("   3. If not found, manual association is required");
    } catch (error) {
      console.log("❌ Status check failed:", error.message || error);
    }

    console.log("");
    console.log("🎯 Summary:");
    console.log("  • User account association: ✅ Completed");
    console.log("  • Router contract association: ❌ Requires manual intervention");
    console.log("");
    console.log("🛠️ Next Steps:");
    console.log("  1. Manually associate VSTA with Router contract");
    console.log("  2. Use HashPack wallet or HashScan");
    console.log("  3. Router Account ID: 0.0.7098748");
    console.log("  4. VSTA Token ID: 0.0.7098743");
    console.log("");
    console.log("📖 Manual Association Guide:");
    console.log("   • HashPack: Find VSTA token → Associate → 0.0.7098748");
    console.log("   • HashScan: https://hashscan.io/testnet/account/0.0.7098748");

  } catch (error) {
    console.error("❌ Alternative association failed:", error);
    throw error;
  } finally {
    client.close();
  }
}

// Import required classes
const { ContractFunctionParameters } = require("@hashgraph/sdk");

// Run the alternative association
alternativeAssociation()
  .then(() => {
    console.log("🎉 Alternative association process completed!");
    process.exit(0);
  })
  .catch((error) => {
    console.error("💥 Alternative association failed:", error);
    process.exit(1);
  });
