// @ts-nocheck
import hardhat from 'hardhat';
import { hethers } from '@hashgraph/hethers';

async function getAddressFromAccount() {
    const [signer] = await hardhat.hethers.getSigners();
    
    console.log('=== Account Information ===');
    console.log(`Account ID: ${await signer.getAccountId()}`);
    console.log(`Address: ${signer.address}`);
    console.log(`Balance: ${await signer.getBalance()} HBAR`);
    
    // Sử dụng address này làm FEE_TO_SETTER
    console.log('\n=== Recommended .env values ===');
    console.log(`FEE_TO_SETTER=${signer.address}`);
}

if (require.main === module) {
    getAddressFromAccount()
        .then(() => process.exit(0))
        .catch((error) => {
            console.error(error);
            process.exit(1);
        });
}

module.exports = getAddressFromAccount;
