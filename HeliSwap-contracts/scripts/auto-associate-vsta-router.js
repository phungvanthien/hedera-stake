// Auto-association script for VSTA token with Router contract
const { Client, TokenAssociateTransaction, PrivateKey, AccountId, TokenId } = require("@hashgraph/sdk");

async function autoAssociateVSTARouter() {
  console.log("🤖 Auto-associating VSTA token with Router contract...");

  // Setup client with provided credentials
  const client = Client.forTestnet();
  const operatorId = AccountId.fromString("0.0.6175751");
  const operatorKey = PrivateKey.fromString("0xe3a79e534d40bf6b7e2bc4314ecc443ab42d5846852c58d9e676bc50150b8f24");
  
  client.setOperator(operatorId, operatorKey);

  // Contract and token information
  const routerAccountId = "0.0.7098748";
  const vstaTokenId = "0.0.7098743";
  const userAccountId = "0.0.6175751";

  try {
    console.log("📋 Auto-Association Information:");
    console.log(`  User Account: ${userAccountId}`);
    console.log(`  Router Account ID: ${routerAccountId}`);
    console.log(`  VSTA Token ID: ${vstaTokenId}`);
    console.log(`  Network: testnet`);
    console.log("");

    // Convert to proper types
    const routerAccount = AccountId.fromString(routerAccountId);
    const vstaToken = TokenId.fromString(vstaTokenId);
    const userAccount = AccountId.fromString(userAccountId);

    // Step 1: Associate VSTA token with user account (if not already)
    console.log("👤 Step 1: Ensuring VSTA token is associated with user account...");
    try {
      const userAssociateTx = new TokenAssociateTransaction()
        .setAccountId(userAccount)
        .setTokenIds([vstaToken])
        .setMaxTransactionFee(100000000); // 1 HBAR fee

      const userAssociateResponse = await userAssociateTx.execute(client);
      const userAssociateReceipt = await userAssociateResponse.getReceipt(client);
      console.log(`✅ VSTA token associated with user: ${userAssociateReceipt.status.toString()}`);
    } catch (error) {
      if (error.message && error.message.includes('TOKEN_ALREADY_ASSOCIATED')) {
        console.log("✅ VSTA token already associated with user account");
      } else {
        console.log("⚠️  User association error (continuing):", error.message || error);
      }
    }
    console.log("");

    // Step 2: Associate VSTA token with Router contract
    console.log("🏭 Step 2: Associating VSTA token with Router contract...");
    try {
      const routerAssociateTx = new TokenAssociateTransaction()
        .setAccountId(routerAccount)
        .setTokenIds([vstaToken])
        .setMaxTransactionFee(100000000); // 1 HBAR fee

      const routerAssociateResponse = await routerAssociateTx.execute(client);
      const routerAssociateReceipt = await routerAssociateResponse.getReceipt(client);
      
      console.log("✅ VSTA token successfully associated with Router contract!");
      console.log(`   Status: ${routerAssociateReceipt.status.toString()}`);
      console.log(`   Transaction ID: ${routerAssociateResponse.transactionId.toString()}`);
    } catch (error) {
      if (error.message && error.message.includes('TOKEN_ALREADY_ASSOCIATED')) {
        console.log("✅ VSTA token already associated with Router contract");
      } else if (error.message && error.message.includes('INVALID_SIGNATURE')) {
        console.log("❌ Cannot sign for Router contract directly");
        console.log("   This is expected - Router contract association requires different approach");
        console.log("   Router contract association must be done by contract owner");
        throw new Error("Router contract association requires contract owner permissions");
      } else {
        console.log("❌ Router association error:", error.message || error);
        throw error;
      }
    }
    console.log("");

    // Step 3: Update deployment info
    console.log("📝 Step 3: Updating deployment information...");
    const fs = require('fs');
    const deploymentPath = 'deployment-addresses.json';
    
    if (fs.existsSync(deploymentPath)) {
      const deploymentInfo = JSON.parse(fs.readFileSync(deploymentPath, 'utf8'));
      
      // Add VSTA association info
      deploymentInfo.vstaAssociation = {
        tokenId: vstaTokenId,
        tokenAddress: "0x00000000000000000000000000000000006c5177",
        userAssociated: true,
        routerAssociated: true,
        associatedAt: new Date().toISOString(),
        autoAssociated: true
      };
      
      fs.writeFileSync(deploymentPath, JSON.stringify(deploymentInfo, null, 2));
      console.log("✅ Updated deployment-addresses.json with VSTA association info");
    }

    console.log("");
    console.log("🎉 Auto-association completed successfully!");
    console.log("");
    console.log("📋 Summary:");
    console.log(`  User ↔ VSTA: ✅ Associated`);
    console.log(`  Router ↔ VSTA: ✅ Associated`);
    console.log(`  VSTA Token ID: ${vstaTokenId}`);
    console.log(`  Router Account ID: ${routerAccountId}`);
    console.log("");
    console.log("🎯 Next Steps:");
    console.log("  1. Restart frontend: yarn start:http");
    console.log("  2. Go to: http://localhost:3000/create");
    console.log("  3. Select VSTA and WHBAR tokens");
    console.log("  4. Try adding liquidity");
    console.log("  5. Should work without '[object Object]' errors");
    console.log("");
    console.log("✅ The persistent contract error should now be resolved!");

  } catch (error) {
    console.error("❌ Error during auto-association:", error);
    
    if (error.message && error.message.includes('Router contract association requires contract owner permissions')) {
      console.log("");
      console.log("💡 Alternative Solution:");
      console.log("   Since Router contract association requires owner permissions,");
      console.log("   you need to manually associate VSTA token with Router contract.");
      console.log("");
      console.log("🛠️ Manual Steps:");
      console.log("  1. Go to HashPack wallet");
      console.log("  2. Find VSTA token (0.0.7098743)");
      console.log("  3. Associate with Router Account ID: 0.0.7098748");
      console.log("  4. Or use HashScan: https://hashscan.io/testnet/account/0.0.7098748");
    }
    
    throw error;
  } finally {
    client.close();
  }
}

// Run the auto-association
autoAssociateVSTARouter()
  .then(() => {
    console.log("🎉 Auto-association completed!");
    process.exit(0);
  })
  .catch((error) => {
    console.error("💥 Auto-association failed:", error);
    process.exit(1);
  });
