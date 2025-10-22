import { Client, TokenAssociateTransaction, PrivateKey, AccountId, TokenId } from "@hashgraph/sdk";
import * as dotenv from "dotenv";

dotenv.config();

async function associateRouterWithVSTAFinal() {
  console.log("🔗 Final Router-VSTA Association...");

  // Setup client
  const client = Client.forTestnet();
  const operatorId = AccountId.fromString(process.env.HEDERA_ACCOUNT_ID!);
  const operatorKey = PrivateKey.fromString(process.env.HEDERA_PRIVATE_KEY!);
  
  client.setOperator(operatorId, operatorKey);

  const routerAccountId = "0.0.7098748";
  const vstaTokenId = "0.0.7098743";

  try {
    console.log("📋 Association Information:");
    console.log(`  Router Account: ${routerAccountId}`);
    console.log(`  VSTA Token ID: ${vstaTokenId}`);
    console.log("");

    // Convert to proper types
    const routerAccount = AccountId.fromString(routerAccountId);
    const vstaToken = TokenId.fromString(vstaTokenId);

    console.log("🚀 Creating association transaction...");

    // Create token associate transaction
    const associateTx = new TokenAssociateTransaction()
      .setAccountId(routerAccount)
      .setTokenIds([vstaToken])
      .setMaxTransactionFee(100000000); // 1 HBAR fee

    console.log("📤 Submitting association transaction...");
    const associateResponse = await associateTx.execute(client);
    const associateReceipt = await associateResponse.getReceipt(client);

    console.log("✅ Router successfully associated with VSTA token!");
    console.log(`   Status: ${associateReceipt.status.toString()}`);
    console.log("");

    console.log("🎯 Next Steps:");
    console.log("  1. Router contract is now associated with VSTA token");
    console.log("  2. You can now add liquidity with VSTA/WHBAR");
    console.log("  3. Go to http://localhost:3000/create to test");
    console.log("  4. Select VSTA and WHBAR tokens");
    console.log("  5. Enter amounts and try adding liquidity");

  } catch (error) {
    console.error("❌ Error associating Router with VSTA:", error);
    
    if (error.message.includes('TOKEN_ALREADY_ASSOCIATED')) {
      console.log("✅ VSTA token is already associated with Router contract");
      console.log("   The association already exists, no action needed");
    } else if (error.message.includes('INVALID_SIGNATURE')) {
      console.log("💡 Cannot sign for Router contract directly");
      console.log("   Router contract association must be done by contract owner");
      console.log("   This is expected behavior for smart contracts");
    } else {
      console.log("💡 Other error occurred:", error.message);
    }
    
    // Don't throw error, just log it
    console.log("   Continuing with other fixes...");
  } finally {
    client.close();
  }
}

// Run the association
associateRouterWithVSTAFinal()
  .then(() => {
    console.log("🎉 Router-VSTA association check completed!");
    process.exit(0);
  })
  .catch((error) => {
    console.error("💥 Router-VSTA association failed:", error);
    process.exit(1);
  });
