import { Client, TokenAssociateTransaction, PrivateKey, AccountId, TokenId, ContractExecuteTransaction, ContractId } from "@hashgraph/sdk";
import * as dotenv from "dotenv";

dotenv.config();

async function approveVSTAForRouter() {
  console.log("🔐 Approving VSTA token for Router contract...");

  // Setup client
  const client = Client.forTestnet();
  const operatorId = AccountId.fromString(process.env.HEDERA_ACCOUNT_ID!);
  const operatorKey = PrivateKey.fromString(process.env.HEDERA_PRIVATE_KEY!);
  
  client.setOperator(operatorId, operatorKey);

  // Contract and token information
  const routerAddress = "0x00000000000000000000000000000000006c516c";
  const vstaTokenId = "0.0.7098743";
  const userAccountId = "0.0.6175751";
  const approvalAmount = "1000000000000"; // 1,000,000 VSTA tokens (with 3 decimals)

  try {
    console.log("📋 Approval Information:");
    console.log(`  User Account: ${userAccountId}`);
    console.log(`  VSTA Token ID: ${vstaTokenId}`);
    console.log(`  Router Address: ${routerAddress}`);
    console.log(`  Approval Amount: ${approvalAmount} (1,000,000 VSTA)`);
    console.log("");

    // Convert addresses to proper formats
    const routerContractId = ContractId.fromEvmAddress(0, 0, routerAddress);
    const vstaToken = TokenId.fromString(vstaTokenId);
    const userAccount = AccountId.fromString(userAccountId);

    console.log("🚀 Creating approval transaction...");

    // Create token approval transaction
    const approvalTx = new ContractExecuteTransaction()
      .setContractId(routerContractId)
      .setGas(2000000) // 200K gas for approval
      .setFunction(
        'approve',
        new ContractFunctionParameters()
          .addAddress(routerAddress) // spender (Router contract)
          .addUint256(approvalAmount) // amount to approve
      );

    console.log("📤 Submitting approval transaction...");
    const approvalResponse = await approvalTx.execute(client);
    const approvalReceipt = await approvalResponse.getReceipt(client);

    console.log("✅ VSTA token successfully approved for Router contract!");
    console.log(`   Transaction ID: ${approvalReceipt.transactionId.toString()}`);
    console.log(`   Status: ${approvalReceipt.status.toString()}`);
    console.log(`   Gas Used: ${approvalReceipt.gasUsed}`);
    console.log("");

    console.log("🎯 Next Steps:");
    console.log("  1. VSTA token is now approved for Router contract");
    console.log("  2. You can now add liquidity with VSTA/WHBAR");
    console.log("  3. Go to http://localhost:3000/create to test");
    console.log("  4. Select VSTA and WHBAR tokens");
    console.log("  5. Enter amounts and try adding liquidity");

  } catch (error) {
    console.error("❌ Error approving VSTA token:", error);
    
    if (error.message.includes('INSUFFICIENT_GAS')) {
      console.log("💡 Try increasing gas limit");
    } else if (error.message.includes('INVALID_SIGNATURE')) {
      console.log("💡 Check account permissions");
    } else if (error.message.includes('TOKEN_NOT_ASSOCIATED')) {
      console.log("💡 VSTA token not associated with user account");
      console.log("   Solution: Associate VSTA token first");
    }
    
    throw error;
  } finally {
    client.close();
  }
}

// Import required classes
import { ContractFunctionParameters } from "@hashgraph/sdk";

// Run the approval
approveVSTAForRouter()
  .then(() => {
    console.log("🎉 VSTA token approval completed successfully!");
    process.exit(0);
  })
  .catch((error) => {
    console.error("💥 VSTA token approval failed:", error);
    process.exit(1);
  });
