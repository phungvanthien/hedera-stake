// @ts-nocheck
import hardhat from 'hardhat';
import {hethers} from "@hashgraph/hethers";
import * as fs from 'fs';

async function setupVSTAForStaking() {
    console.log('🚀 Setting up VSTA Token for Staking on Hedera Testnet...');
    
    // Load VSTA token info
    const vstaInfo = JSON.parse(fs.readFileSync('./vsta-token-info.json', 'utf8'));
    const deploymentInfo = JSON.parse(fs.readFileSync('./deployment-addresses.json', 'utf8'));
    
    console.log('📋 Using deployed contracts:');
    console.log(`   VSTA Token: ${vstaInfo.tokenAddress} (${vstaInfo.tokenId})`);
    console.log(`   Factory: ${deploymentInfo.factory}`);
    console.log(`   Router: ${deploymentInfo.router}`);
    console.log(`   WHBAR: ${deploymentInfo.whbar}`);
    
    try {
        // @ts-ignore
        const [signer] = await hardhat.hethers.getSigners();
        const signerAddress = signer.address;
        const signerAccountId = signer._signer.account;
        
        console.log(`\n🔑 Using account: ${signerAccountId} (${signerAddress})`);
        
        // 1. Associate VSTA token to our account (if needed - HTS tokens need association)
        console.log('\n1️⃣ Associating VSTA token...');
        try {
            const Hashgraph = require('../utils/hashgraph').Hashgraph;
            const client = Hashgraph.clientFor(hardhat.network.name);
            // @ts-ignore
            const clientPK = signer._signingKey().privateKey;
            
            await Hashgraph.associateToken(
                client.setOperator(signerAccountId, clientPK),
                clientPK,
                signerAccountId,
                vstaInfo.tokenId
            );
            console.log('   ✅ VSTA token associated successfully');
        } catch (error) {
            console.log('   ⚠️  Association may already exist or error occurred:', error.message);
        }
        
        // 2. Create VSTA/WHBAR trading pair
        console.log('\n2️⃣ Creating VSTA/WHBAR trading pair...');
        const factory = await hardhat.hethers.getContractAt("UniswapV2Factory", deploymentInfo.factory);
        
        // Check if pair already exists
        let pairAddress = await factory.getPair(vstaInfo.tokenAddress, deploymentInfo.whbar);
        if (pairAddress === '0x0000000000000000000000000000000000000000') {
            const createPairTx = await factory.createPair(vstaInfo.tokenAddress, deploymentInfo.whbar);
            const receipt = await createPairTx.wait();
            pairAddress = receipt.events.find(e => e.event === 'PairCreated')?.args?.pair;
            console.log(`   ✅ VSTA/WHBAR pair created: ${pairAddress}`);
        } else {
            console.log(`   ℹ️  VSTA/WHBAR pair already exists: ${pairAddress}`);
        }
        
        // 3. Get the LP token address (same as pair address)
        const lpTokenAddress = pairAddress;
        console.log(`   📊 LP Token Address: ${lpTokenAddress}`);
        
        // 4. Create summary for staking setup
        const stakingSetup = {
            vstaToken: {
                name: vstaInfo.name,
                symbol: vstaInfo.symbol,
                address: vstaInfo.tokenAddress,
                tokenId: vstaInfo.tokenId,
                decimals: vstaInfo.decimals,
                maxSupply: vstaInfo.maxSupply
            },
            whbarToken: {
                address: deploymentInfo.whbar
            },
            tradingPair: {
                address: pairAddress,
                token0: vstaInfo.tokenAddress,
                token1: deploymentInfo.whbar
            },
            lpToken: {
                address: lpTokenAddress,
                name: "VSTA-WHBAR LP Token",
                symbol: "VSTA-WHBAR-LP"
            },
            contracts: {
                factory: deploymentInfo.factory,
                router: deploymentInfo.router
            },
            network: hardhat.network.name,
            setupAt: new Date().toISOString()
        };
        
        // Save setup info
        fs.writeFileSync('./vsta-staking-setup.json', JSON.stringify(stakingSetup, null, 2));
        console.log(`💾 Staking setup info saved to: vsta-staking-setup.json`);
        
        console.log('\n🎯 VSTA Token is now ready for staking!');
        console.log('\n📋 Next steps to complete staking setup:');
        console.log('1. Add liquidity to create LP tokens:');
        console.log(`   - Token0 (VSTA): ${vstaInfo.tokenAddress}`);
        console.log(`   - Token1 (WHBAR): ${deploymentInfo.whbar}`);
        console.log(`   - Pair Address: ${pairAddress}`);
        console.log(`   - LP Token Address: ${lpTokenAddress}`);
        
        console.log('\n2. Deploy yield farming campaign:');
        console.log('   - Use Factory from HeliSwap-yield-farming');
        console.log(`   - Set stakingToken to: ${lpTokenAddress}`);
        
        console.log('\n3. Add rewards to campaign:');
        console.log('   - WHBAR rewards');
        console.log('   - Other token rewards (optional)');
        
        return stakingSetup;
        
    } catch (error) {
        console.error('❌ Failed to setup VSTA for staking:', error);
        throw error;
    }
}

// Run if called directly
if (require.main === module) {
    setupVSTAForStaking()
        .then(() => {
            console.log('\n🎉 VSTA staking setup completed successfully!');
            process.exit(0);
        })
        .catch((error) => {
            console.error('❌ VSTA staking setup failed:', error);
            process.exit(1);
        });
}

module.exports = setupVSTAForStaking;
