import { Client, PrivateKey, AccountId } from "@hashgraph/sdk";
import * as dotenv from "dotenv";

dotenv.config();

async function redeploySimple() {
  console.log("🔄 Simple contract redeployment...");

  // Setup client
  const client = Client.forTestnet();
  const operatorId = AccountId.fromString(process.env.HEDERA_ACCOUNT_ID!);
  const operatorKey = PrivateKey.fromString(process.env.HEDERA_PRIVATE_KEY!);
  
  client.setOperator(operatorId, operatorKey);

  try {
    console.log("📋 Redeployment Information:");
    console.log(`  User Account: ${operatorId.toString()}`);
    console.log(`  VSTA Token ID: 0.0.7098743`);
    console.log(`  Network: testnet`);
    console.log("");

    // Run the original deployment script
    console.log("🚀 Running original deployment script...");
    const { exec } = require('child_process');
    
    exec('npx hardhat run scripts/deploy-testnet.ts --network testnet', (error, stdout, stderr) => {
      if (error) {
        console.error(`❌ Deployment error: ${error}`);
        return;
      }
      if (stderr) {
        console.error(`❌ Deployment stderr: ${stderr}`);
        return;
      }
      console.log(`✅ Deployment output: ${stdout}`);
    });

    console.log("");
    console.log("🎯 After deployment, you need to:");
    console.log("  1. Associate VSTA token with new Router contract");
    console.log("  2. Update frontend .env with new addresses");
    console.log("  3. Restart frontend");
    console.log("  4. Test adding VSTA/WHBAR liquidity");

  } catch (error) {
    console.error("❌ Error during redeployment:", error);
    throw error;
  } finally {
    client.close();
  }
}

// Run the redeployment
redeploySimple()
  .then(() => {
    console.log("🎉 Simple redeployment completed!");
    process.exit(0);
  })
  .catch((error) => {
    console.error("💥 Simple redeployment failed:", error);
    process.exit(1);
  });
