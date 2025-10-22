import { Client, AccountBalanceQuery, TokenInfoQuery, AccountId, PrivateKey } from "@hashgraph/sdk";
import * as dotenv from "dotenv";

dotenv.config();

async function checkTokenStatus() {
  console.log("🔍 Checking token association and approval status...");

  // Setup client
  const client = Client.forTestnet();
  const operatorId = AccountId.fromString(process.env.HEDERA_ACCOUNT_ID!);
  const operatorKey = PrivateKey.fromString(process.env.HEDERA_PRIVATE_KEY!);
  
  client.setOperator(operatorId, operatorKey);

  const userAccountId = "0.0.6175751";
  const vstaTokenId = "0.0.7098743";
  const routerAddress = "0x00000000000000000000000000000000006c516c";

  try {
    console.log("📋 Account Information:");
    console.log(`  User Account: ${userAccountId}`);
    console.log(`  VSTA Token ID: ${vstaTokenId}`);
    console.log(`  Router Address: ${routerAddress}`);
    console.log("");

    // 1. Check user account balance
    console.log("💰 1. Checking user account balance...");
    const balanceQuery = new AccountBalanceQuery()
      .setAccountId(userAccountId);
    
    const balance = await balanceQuery.execute(client);
    console.log(`  HBAR Balance: ${balance.hbars.toString()}`);
    
    // Check for VSTA token in balance
    const vstaBalance = balance.tokens?.get(vstaTokenId);
    if (vstaBalance) {
      console.log(`  VSTA Balance: ${vstaBalance.toString()}`);
    } else {
      console.log("  ❌ VSTA token not found in balance (not associated)");
    }
    console.log("");

    // 2. Check VSTA token info
    console.log("🔍 2. Checking VSTA token information...");
    const tokenInfoQuery = new TokenInfoQuery()
      .setTokenId(vstaTokenId);
    
    const tokenInfo = await tokenInfoQuery.execute(client);
    console.log(`  Token Name: ${tokenInfo.name}`);
    console.log(`  Token Symbol: ${tokenInfo.symbol}`);
    console.log(`  Token Decimals: ${tokenInfo.decimals}`);
    console.log(`  Token Supply: ${tokenInfo.totalSupply.toString()}`);
    console.log("");

    // 3. Check token associations
    console.log("🔗 3. Checking token associations...");
    const accountInfo = await new AccountInfoQuery()
      .setAccountId(userAccountId)
      .execute(client);
    
    console.log(`  Account Key: ${accountInfo.key.toString()}`);
    console.log(`  Account Balance: ${accountInfo.balance.toString()}`);
    
    // Check if VSTA is in the token list
    const associatedTokens = accountInfo.tokenRelationships;
    const vstaAssociated = associatedTokens?.some(token => token.tokenId.toString() === vstaTokenId);
    
    if (vstaAssociated) {
      console.log("  ✅ VSTA token is associated with user account");
    } else {
      console.log("  ❌ VSTA token is NOT associated with user account");
      console.log("  🔧 Solution: Associate VSTA token with user account");
    }
    console.log("");

    // 4. Check Router contract association
    console.log("🏭 4. Checking Router contract association...");
    try {
      const routerAccountId = AccountId.fromEvmAddress(0, 0, routerAddress);
      const routerInfo = await new AccountInfoQuery()
        .setAccountId(routerAccountId)
        .execute(client);
      
      const routerAssociatedTokens = routerInfo.tokenRelationships;
      const routerVstaAssociated = routerAssociatedTokens?.some(token => token.tokenId.toString() === vstaTokenId);
      
      if (routerVstaAssociated) {
        console.log("  ✅ VSTA token is associated with Router contract");
      } else {
        console.log("  ❌ VSTA token is NOT associated with Router contract");
        console.log("  🔧 Solution: Associate VSTA token with Router contract");
      }
    } catch (error) {
      console.log("  ❌ Could not check Router contract association");
      console.log(`  Error: ${error.message}`);
    }
    console.log("");

    // 5. Recommendations
    console.log("🎯 5. Recommendations:");
    if (!vstaAssociated) {
      console.log("  • Associate VSTA token with user account");
    }
    if (!routerVstaAssociated) {
      console.log("  • Associate VSTA token with Router contract");
    }
    console.log("  • Check token approvals in wallet");
    console.log("  • Verify sufficient token balances");
    console.log("  • Check gas limits are sufficient");

  } catch (error) {
    console.error("❌ Error checking token status:", error);
    throw error;
  } finally {
    client.close();
  }
}

// Import AccountInfoQuery
import { AccountInfoQuery } from "@hashgraph/sdk";

// Run the check
checkTokenStatus()
  .then(() => {
    console.log("🎉 Token status check completed!");
    process.exit(0);
  })
  .catch((error) => {
    console.error("💥 Token status check failed:", error);
    process.exit(1);
  });
