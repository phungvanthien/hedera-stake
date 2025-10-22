import { Client, AccountId, PrivateKey } from "@hashgraph/sdk";
import * as dotenv from "dotenv";

dotenv.config();

async function convertRouterAddress() {
  console.log("🔄 Converting Router EVM address to Hedera Account ID...");

  // Setup client
  const client = Client.forTestnet();
  const operatorId = AccountId.fromString(process.env.HEDERA_ACCOUNT_ID!);
  const operatorKey = PrivateKey.fromString(process.env.HEDERA_PRIVATE_KEY!);
  
  client.setOperator(operatorId, operatorKey);

  const routerEVMAddress = "0x00000000000000000000000000000000006c516c";

  try {
    console.log("📋 Router Information:");
    console.log(`  EVM Address: ${routerEVMAddress}`);
    console.log("");

    // Convert EVM address to Hedera Account ID
    const routerAccountId = AccountId.fromEvmAddress(0, 0, routerEVMAddress);
    console.log(`  Hedera Account ID: ${routerAccountId.toString()}`);
    console.log("");

    // Verify the account exists
    try {
      const accountInfo = await new AccountInfoQuery()
        .setAccountId(routerAccountId)
        .execute(client);
      
      console.log("✅ Router account verified:");
      console.log(`  Account ID: ${accountInfo.accountId.toString()}`);
      console.log(`  Balance: ${accountInfo.balance.toString()} HBAR`);
      console.log(`  Key: ${accountInfo.key.toString()}`);
      console.log("");

      console.log("🎯 Correct Approval Information:");
      console.log(`  VSTA Token ID: 0.0.7098743`);
      console.log(`  Router Account ID: ${routerAccountId.toString()}`);
      console.log(`  User Account: 0.0.6175751`);
      console.log(`  Approval Amount: 100000 (or higher)`);
      console.log("");

      console.log("🛠️ Correct Approval Steps:");
      console.log("  1. Open HashPack wallet");
      console.log("  2. Go to VSTA token (0.0.7098743)");
      console.log("  3. Click 'Give Allowance'");
      console.log(`  4. Account ID: ${routerAccountId.toString()}`);
      console.log("  5. Amount: 100000 (or higher)");
      console.log("  6. Confirm transaction");
      console.log("");

      console.log("❌ Common Mistakes:");
      console.log("  • Don't use EVM address (0x00000000000000000000000000000000006c516c)");
      console.log("  • Use Hedera Account ID instead");
      console.log("  • Make sure amount is sufficient");
      console.log("  • Check token is associated with your account");

    } catch (error) {
      console.error("❌ Error verifying router account:", error);
      console.log("💡 The router account might not exist or be accessible");
    }

  } catch (error) {
    console.error("❌ Error converting router address:", error);
    throw error;
  } finally {
    client.close();
  }
}

// Import required classes
import { AccountInfoQuery } from "@hashgraph/sdk";

// Run the conversion
convertRouterAddress()
  .then(() => {
    console.log("🎉 Router address conversion completed!");
    process.exit(0);
  })
  .catch((error) => {
    console.error("💥 Router address conversion failed:", error);
    process.exit(1);
  });
