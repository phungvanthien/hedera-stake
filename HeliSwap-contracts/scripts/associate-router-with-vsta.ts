import { Client, TokenAssociateTransaction, PrivateKey, AccountId } from "@hashgraph/sdk";
import * as dotenv from "dotenv";

dotenv.config();

async function associateRouterWithVSTA() {
  console.log("🔗 Associating Router contract with VSTA token...");

  // Setup client
  const client = Client.forTestnet();
  const operatorId = AccountId.fromString(process.env.HEDERA_ACCOUNT_ID!);
  const operatorKey = PrivateKey.fromString(process.env.HEDERA_PRIVATE_KEY!);
  
  client.setOperator(operatorId, operatorKey);

  // Contract addresses
  const routerAddress = "0x00000000000000000000000000000000006c516c";
  const vstaTokenId = "0.0.7098743";

  try {
    console.log("📋 Contract Info:");
    console.log(`  Router Address: ${routerAddress}`);
    console.log(`  VSTA Token ID: ${vstaTokenId}`);

    // Convert router address to AccountId
    const routerAccountId = AccountId.fromEvmAddress(0, 0, routerAddress);
    console.log(`  Router Account ID: ${routerAccountId.toString()}`);

    // Create token associate transaction
    const associateTx = new TokenAssociateTransaction()
      .setAccountId(routerAccountId)
      .setTokenIds([vstaTokenId]);

    console.log("🚀 Submitting association transaction...");
    const associateResponse = await associateTx.execute(client);
    const associateReceipt = await associateResponse.getReceipt(client);

    console.log("✅ Router successfully associated with VSTA token!");
    console.log(`   Status: ${associateReceipt.status.toString()}`);

  } catch (error) {
    console.error("❌ Error associating Router with VSTA:", error);
    throw error;
  } finally {
    client.close();
  }
}

// Run the association
associateRouterWithVSTA()
  .then(() => {
    console.log("🎉 Router-VSTA association completed successfully!");
    process.exit(0);
  })
  .catch((error) => {
    console.error("💥 Association failed:", error);
    process.exit(1);
  });
