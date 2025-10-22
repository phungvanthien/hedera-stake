import { Client, TokenAssociateTransaction, PrivateKey, AccountId, TokenId } from "@hashgraph/sdk";
import * as dotenv from "dotenv";

dotenv.config();

async function associateVSTAWithNewRouter() {
  console.log("🔗 Associating VSTA token with new Router contract...");

  // Setup client
  const client = Client.forTestnet();
  const operatorId = AccountId.fromString(process.env.HEDERA_ACCOUNT_ID!);
  const operatorKey = PrivateKey.fromString(process.env.HEDERA_PRIVATE_KEY!);
  
  client.setOperator(operatorId, operatorKey);

  // New contract addresses from redeployment
  const newRouterAddress = "0x00000000000000000000000000000000006c6592";
  const vstaTokenId = "0.0.7098743";

  try {
    console.log("📋 Association Information:");
    console.log(`  New Router Address: ${newRouterAddress}`);
    console.log(`  VSTA Token ID: ${vstaTokenId}`);
    console.log(`  User Account: ${operatorId.toString()}`);
    console.log("");

    // Convert router address to AccountId
    const routerAccountId = AccountId.fromEvmAddress(0, 0, newRouterAddress);
    console.log(`  Router Account ID: ${routerAccountId.toString()}`);
    console.log("");

    // Associate VSTA token with new Router contract
    console.log("🚀 Associating VSTA token with new Router...");
    const vstaToken = TokenId.fromString(vstaTokenId);

    const associateTx = new TokenAssociateTransaction()
      .setAccountId(routerAccountId)
      .setTokenIds([vstaToken])
      .setMaxTransactionFee(100000000); // 1 HBAR fee

    const associateResponse = await associateTx.execute(client);
    const associateReceipt = await associateResponse.getReceipt(client);

    console.log("✅ VSTA token successfully associated with new Router!");
    console.log(`   Status: ${associateReceipt.status.toString()}`);
    console.log(`   Transaction ID: ${associateResponse.transactionId.toString()}`);
    console.log("");

    // Update deployment info
    const fs = require('fs');
    const deploymentPath = 'deployment-addresses.json';
    
    if (fs.existsSync(deploymentPath)) {
      const deploymentInfo = JSON.parse(fs.readFileSync(deploymentPath, 'utf8'));
      
      // Add VSTA association info
      deploymentInfo.vstaAssociation = {
        tokenId: vstaTokenId,
        tokenAddress: "0x00000000000000000000000000000000006c5177",
        routerAssociated: true,
        associatedAt: new Date().toISOString()
      };
      
      fs.writeFileSync(deploymentPath, JSON.stringify(deploymentInfo, null, 2));
      console.log("✅ Updated deployment-addresses.json with VSTA association info");
    }

    console.log("");
    console.log("🎯 Next Steps:");
    console.log("  1. Update frontend .env with new contract addresses");
    console.log("  2. Restart frontend");
    console.log("  3. Test adding VSTA/WHBAR liquidity");
    console.log("  4. Verify all operations work correctly");
    console.log("");
    console.log("📋 New Contract Addresses:");
    console.log(`  Factory: 0x00000000000000000000000000000000006c6590`);
    console.log(`  Router: ${newRouterAddress}`);
    console.log(`  Router Account ID: ${routerAccountId.toString()}`);
    console.log(`  VSTA Token: ${vstaTokenId}`);
    console.log("");
    console.log("🔗 Associations:");
    console.log(`  Router ↔ VSTA: ✅ Associated`);
    console.log(`  User ↔ VSTA: ✅ Already associated`);

  } catch (error) {
    console.error("❌ Error associating VSTA with new Router:", error);
    
    if (error.message.includes('TOKEN_ALREADY_ASSOCIATED')) {
      console.log("✅ VSTA token is already associated with Router contract");
    } else if (error.message.includes('INVALID_SIGNATURE')) {
      console.log("💡 Cannot sign for Router contract directly");
      console.log("   This is expected behavior for smart contracts");
      console.log("   Router contract association must be done by contract owner");
    } else {
      console.log("💡 Other error occurred:", error.message);
    }
    
    throw error;
  } finally {
    client.close();
  }
}

// Run the association
associateVSTAWithNewRouter()
  .then(() => {
    console.log("🎉 VSTA-Router association completed!");
    process.exit(0);
  })
  .catch((error) => {
    console.error("💥 VSTA-Router association failed:", error);
    process.exit(1);
  });
