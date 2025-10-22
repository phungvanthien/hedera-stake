// @ts-nocheck
import hardhat from 'hardhat';
import {Hashgraph} from "../utils/hashgraph";
import * as fs from 'fs';

async function associateVSTAToFactory() {
    console.log('🔗 Associating VSTA token to Factory contract...');
    
    // Load info
    const vstaInfo = JSON.parse(fs.readFileSync('./vsta-token-info.json', 'utf8'));
    const deploymentInfo = JSON.parse(fs.readFileSync('./deployment-addresses.json', 'utf8'));
    
    console.log(`VSTA Token ID: ${vstaInfo.tokenId}`);
    console.log(`Factory Address: ${deploymentInfo.factory}`);
    
    try {
        // @ts-ignore
        const [signer] = await hardhat.hethers.getSigners();
        const signerAccountId = signer._signer.account;
        
        console.log(`Using account: ${signerAccountId}`);
        
        // Get Factory contract address as Hedera account ID
        const factoryAddress = deploymentInfo.factory;
        const factoryAccountId = hardhat.hethers.utils.getAccountIdFromAddress(factoryAddress);
        
        console.log(`Factory Account ID: ${factoryAccountId}`);
        
        // Associate VSTA token to Factory contract
        // @ts-ignore
        const clientPK = signer._signingKey().privateKey;
        const client = Hashgraph.clientFor(hardhat.network.name).setOperator(signerAccountId, clientPK);
        
        console.log('Associating VSTA token to Factory contract...');
        await Hashgraph.associateToken(
            client,
            clientPK,
            factoryAccountId,
            vstaInfo.tokenId
        );
        
        console.log('✅ VSTA token associated to Factory contract successfully!');
        
        return true;
        
    } catch (error) {
        console.error('❌ Failed to associate VSTA to Factory:', error);
        throw error;
    }
}

// Run if called directly
if (require.main === module) {
    associateVSTAToFactory()
        .then(() => {
            console.log('\n🎉 VSTA-Factory association completed!');
            process.exit(0);
        })
        .catch((error) => {
            console.error('❌ VSTA-Factory association failed:', error);
            process.exit(1);
        });
}

module.exports = associateVSTAToFactory;
