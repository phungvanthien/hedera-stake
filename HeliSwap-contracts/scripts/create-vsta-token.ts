// @ts-nocheck
import hardhat from 'hardhat';
import {Hashgraph} from "../utils/hashgraph";
import {hethers} from "@hashgraph/hethers";

async function createVSTAToken() {
    console.log('🚀 Creating VSTA Token on Hedera Testnet...');
    
    // Token parameters
    const name = "Vista Token";
    const symbol = "VSTA";
    const maxSupply = 100000; // 100,000 tokens as requested
    const decimals = 3; // 3 decimals as requested
    
    // Convert to proper decimals: 100,000 tokens with 3 decimals = 100,000,000 (100M smallest units)
    const supplyInSmallestUnits = hethers.BigNumber.from(maxSupply).mul(hethers.BigNumber.from(10).pow(decimals));
    
    console.log(`📋 Token Parameters:`);
    console.log(`   Name: ${name}`);
    console.log(`   Symbol: ${symbol}`);
    console.log(`   Max Supply: ${maxSupply} tokens`);
    console.log(`   Decimals: ${decimals}`);
    console.log(`   Supply in smallest units: ${supplyInSmallestUnits.toString()}`);
    
    try {
        // @ts-ignore
        let signers = await hardhat.hethers.getSigners();
        let clientAccount = signers[0]._signer.account;
        let clientPK = signers[0]._signingKey().privateKey;
        
        console.log(`\n🔑 Using account: ${clientAccount}`);
        
        const client = Hashgraph.clientFor(hardhat.network.name).setOperator(clientAccount, clientPK);
        
        // Create the token with custom parameters
        const token = await Hashgraph.deployToken(
            client, 
            clientPK, 
            name, 
            symbol, 
            supplyInSmallestUnits,
            decimals  // Pass custom decimals
        );
        
        // @ts-ignore
        console.log(`\n✅ VSTA Token deployed successfully!`);
        console.log(`   Token Address: ${token.tokenAddress}`);
        console.log(`   Token ID: ${token.tokenId}`);
        console.log(`   Network: ${hardhat.network.name}`);
        
        // Save token info for later use
        const tokenInfo = {
            name: name,
            symbol: symbol,
            maxSupply: maxSupply,
            decimals: decimals,
            tokenAddress: token.tokenAddress,
            tokenId: token.tokenId,
            network: hardhat.network.name,
            deployedAt: new Date().toISOString()
        };
        
        const fs = require('fs');
        fs.writeFileSync('./vsta-token-info.json', JSON.stringify(tokenInfo, null, 2));
        console.log(`💾 Token info saved to: vsta-token-info.json`);
        
        console.log(`\n🎯 Next steps for staking compatibility:`);
        console.log(`1. Associate token to accounts that will use it`);
        console.log(`2. Create trading pair with WHBAR or other tokens`);
        console.log(`3. Add liquidity to create LP tokens`);
        console.log(`4. Use LP tokens for staking in yield farming`);
        
        // @ts-ignore
        return token;
        
    } catch (error) {
        console.error('❌ Failed to create VSTA token:', error);
        throw error;
    }
}

// Run if called directly
if (require.main === module) {
    createVSTAToken()
        .then(() => {
            console.log('\n🎉 VSTA Token creation completed successfully!');
            process.exit(0);
        })
        .catch((error) => {
            console.error('❌ VSTA Token creation failed:', error);
            process.exit(1);
        });
}

module.exports = createVSTAToken;
