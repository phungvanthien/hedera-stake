// @ts-nocheck
import { hethers } from '@hashgraph/hethers';

function convertAccountIdToAddress(accountId: string): string {
    console.log(`Converting Account ID: ${accountId}`);
    
    // Parse account ID (format: 0.0.123456)
    const parts = accountId.split('.');
    if (parts.length !== 3) {
        throw new Error('Invalid account ID format. Expected: 0.0.123456');
    }
    
    const shard = parseInt(parts[0]);
    const realm = parseInt(parts[1]);
    const account = parseInt(parts[2]);
    
    console.log(`Shard: ${shard}, Realm: ${realm}, Account: ${account}`);
    
    // Convert to address using hethers utility
    const address = hethers.utils.getAddressFromAccount(accountId);
    console.log(`Converted Address: ${address}`);
    
    return address;
}

// Example usage
if (require.main === module) {
    const accountId = process.argv[2];
    
    if (!accountId) {
        console.log('Usage: ts-node convert-account-to-address.ts <account-id>');
        console.log('Example: ts-node convert-account-to-address.ts 0.0.123456');
        process.exit(1);
    }
    
    try {
        const address = convertAccountIdToAddress(accountId);
        console.log('\n=== Update your .env file ===');
        console.log(`FEE_TO_SETTER=${address}`);
    } catch (error) {
        console.error('Error:', error.message);
        process.exit(1);
    }
}

module.exports = convertAccountIdToAddress;
