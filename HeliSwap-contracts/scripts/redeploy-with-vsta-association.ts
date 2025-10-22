import { Client, TokenAssociateTransaction, PrivateKey, AccountId, TokenId, ContractExecuteTransaction, ContractId } from "@hashgraph/sdk";
import * as dotenv from "dotenv";

dotenv.config();

async function redeployWithVSTAAssociation() {
  console.log("🔄 Redeploying contracts with VSTA token association...");

  // Setup client
  const client = Client.forTestnet();
  const operatorId = AccountId.fromString(process.env.HEDERA_ACCOUNT_ID!);
  const operatorKey = PrivateKey.fromString(process.env.HEDERA_PRIVATE_KEY!);
  
  client.setOperator(operatorId, operatorKey);

  const vstaTokenId = "0.0.7098743";
  const userAccountId = "0.0.6175751";

  try {
    console.log("📋 Redeployment Information:");
    console.log(`  User Account: ${userAccountId}`);
    console.log(`  VSTA Token ID: ${vstaTokenId}`);
    console.log(`  Network: testnet`);
    console.log("");

    // 1. Deploy Factory contract
    console.log("🏭 1. Deploying Factory contract...");
    const factoryTx = new ContractCreateTransaction()
      .setBytecode(/* Factory contract bytecode */)
      .setGas(10000000)
      .setConstructorParameters(
        new ContractFunctionParameters()
          .addAddress(process.env.FEE_TO_SETTER || "0x00000000000000000000000000000000005e3c07")
      );

    const factoryResponse = await factoryTx.execute(client);
    const factoryReceipt = await factoryResponse.getReceipt(client);
    const factoryContractId = factoryReceipt.contractId;

    console.log(`✅ Factory deployed: ${factoryContractId?.toString()}`);
    console.log(`   Transaction ID: ${factoryResponse.transactionId.toString()}`);
    console.log("");

    // 2. Deploy Router contract
    console.log("🛣️ 2. Deploying Router contract...");
    const routerTx = new ContractCreateTransaction()
      .setBytecode(/* Router contract bytecode */)
      .setGas(10000000)
      .setConstructorParameters(
        new ContractFunctionParameters()
          .addAddress(factoryContractId?.toSolidityAddress() || "")
          .addAddress(process.env.WHBAR_ADDRESS || "0x00000000000000000000000000000000004340cb")
      );

    const routerResponse = await routerTx.execute(client);
    const routerReceipt = await routerResponse.getReceipt(client);
    const routerContractId = routerReceipt.contractId;

    console.log(`✅ Router deployed: ${routerContractId?.toString()}`);
    console.log(`   Transaction ID: ${routerResponse.transactionId.toString()}`);
    console.log("");

    // 3. Associate VSTA token with Router contract
    console.log("🔗 3. Associating VSTA token with Router contract...");
    const vstaToken = TokenId.fromString(vstaTokenId);
    const routerAccount = AccountId.fromContractId(routerContractId!);

    const associateTx = new TokenAssociateTransaction()
      .setAccountId(routerAccount)
      .setTokenIds([vstaToken])
      .setMaxTransactionFee(100000000);

    const associateResponse = await associateTx.execute(client);
    const associateReceipt = await associateResponse.getReceipt(client);

    console.log(`✅ VSTA token associated with Router: ${associateReceipt.status.toString()}`);
    console.log(`   Transaction ID: ${associateResponse.transactionId.toString()}`);
    console.log("");

    // 4. Associate VSTA token with user account (if not already)
    console.log("👤 4. Associating VSTA token with user account...");
    const userAccount = AccountId.fromString(userAccountId);

    const userAssociateTx = new TokenAssociateTransaction()
      .setAccountId(userAccount)
      .setTokenIds([vstaToken])
      .setMaxTransactionFee(100000000);

    try {
      const userAssociateResponse = await userAssociateTx.execute(client);
      const userAssociateReceipt = await userAssociateResponse.getReceipt(client);
      console.log(`✅ VSTA token associated with user: ${userAssociateReceipt.status.toString()}`);
    } catch (error) {
      if (error.message.includes('TOKEN_ALREADY_ASSOCIATED')) {
        console.log("✅ VSTA token already associated with user account");
      } else {
        throw error;
      }
    }
    console.log("");

    // 5. Save deployment information
    const deploymentInfo = {
      factory: factoryContractId?.toSolidityAddress(),
      router: routerContractId?.toSolidityAddress(),
      whbar: process.env.WHBAR_ADDRESS || "0x00000000000000000000000000000000004340cb",
      feeToSetter: process.env.FEE_TO_SETTER || "0x00000000000000000000000000000000005e3c07",
      vstaTokenId: vstaTokenId,
      vstaTokenAddress: "0x00000000000000000000000000000000006c5177",
      userAccount: userAccountId,
      network: "testnet",
      deployedAt: new Date().toISOString(),
      associations: {
        routerVSTA: true,
        userVSTA: true
      }
    };

    const fs = require('fs');
    fs.writeFileSync('deployment-addresses-vsta.json', JSON.stringify(deploymentInfo, null, 2));
    console.log("✅ Deployment info saved to deployment-addresses-vsta.json");

    console.log("");
    console.log("🎉 Redeployment completed successfully!");
    console.log("");
    console.log("📋 New Contract Addresses:");
    console.log(`  Factory: ${deploymentInfo.factory}`);
    console.log(`  Router: ${deploymentInfo.router}`);
    console.log(`  WHBAR: ${deploymentInfo.whbar}`);
    console.log(`  VSTA Token: ${deploymentInfo.vstaTokenId}`);
    console.log("");
    console.log("🔗 Associations:");
    console.log(`  Router ↔ VSTA: ✅ Associated`);
    console.log(`  User ↔ VSTA: ✅ Associated`);
    console.log("");
    console.log("🎯 Next Steps:");
    console.log("  1. Update frontend .env with new addresses");
    console.log("  2. Restart frontend");
    console.log("  3. Test adding VSTA/WHBAR liquidity");
    console.log("  4. Verify all operations work correctly");

  } catch (error) {
    console.error("❌ Error during redeployment:", error);
    throw error;
  } finally {
    client.close();
  }
}

// Import required classes
import { ContractCreateTransaction, ContractFunctionParameters } from "@hashgraph/sdk";

// Run the redeployment
redeployWithVSTAAssociation()
  .then(() => {
    console.log("🎉 Contract redeployment with VSTA association completed!");
    process.exit(0);
  })
  .catch((error) => {
    console.error("💥 Contract redeployment failed:", error);
    process.exit(1);
  });
