// @ts-nocheck
import * as fs from 'fs';
import * as path from 'path';

interface EnvConfig {
    HEDERA_ACCOUNT_ID: string;
    HEDERA_PRIVATE_KEY: string;
    WHBAR_ADDRESS: string;
    FEE_TO_SETTER: string;
}

function createEnvFile(config: EnvConfig) {
    const envContent = `# Hedera Testnet Configuration
# Tạo account tại https://portal.hedera.com và lấy thông tin từ đó
HEDERA_ACCOUNT_ID=${config.HEDERA_ACCOUNT_ID}
HEDERA_PRIVATE_KEY=${config.HEDERA_PRIVATE_KEY}

# WHBAR Contract Address on Testnet
WHBAR_ADDRESS=${config.WHBAR_ADDRESS}

# Fee Setter Address - sử dụng zero address để disable protocol fees
FEE_TO_SETTER=${config.FEE_TO_SETTER}

# Các lựa chọn cho FEE_TO_SETTER:
# 1. Địa chỉ account của bạn - để bạn có toàn quyền kiểm soát
# 2. Zero address - để disable protocol fees tạm thời
# 3. Multisig wallet - để decentralized control
`;

    fs.writeFileSync('.env', envContent);
    console.log('✅ File .env đã được tạo/cập nhật');
}

function main() {
    console.log('🔧 Setup Environment for Deployment');
    console.log('');
    
    const args = process.argv.slice(2);
    
    if (args.length < 2) {
        console.log('Usage: ts-node setup-env.ts <account-id> <private-key>');
        console.log('Example: ts-node setup-env.ts 0.0.123456 0xabcdef123456...');
        console.log('');
        console.log('⚠️  Bạn cần lấy thông tin từ: https://portal.hedera.com');
        process.exit(1);
    }
    
    const accountId = args[0];
    const privateKey = args[1];
    
    // Validate account ID format
    if (!accountId.match(/^0\.0\.\d+$/)) {
        console.error('❌ Invalid Account ID format. Expected: 0.0.123456');
        process.exit(1);
    }
    
    // Validate private key format
    if (!privateKey.startsWith('0x') || privateKey.length !== 66) {
        console.error('❌ Invalid Private Key format. Expected: 0x + 64 hex characters');
        console.error('   Got:', privateKey.substring(0, 10) + '...');
        process.exit(1);
    }
    
    // Convert account ID to address for fee setter
    const accountNum = accountId.split('.')[2];
    const feeToSetter = `0x${accountNum.padStart(40, '0')}`;
    
    const config: EnvConfig = {
        HEDERA_ACCOUNT_ID: accountId,
        HEDERA_PRIVATE_KEY: privateKey,
        WHBAR_ADDRESS: '0x0000000000000000000000000000000000001c3D',
        FEE_TO_SETTER: feeToSetter
    };
    
    console.log('📋 Configuration:');
    console.log(`  Account ID: ${config.HEDERA_ACCOUNT_ID}`);
    console.log(`  Private Key: ${config.HEDERA_PRIVATE_KEY.substring(0, 10)}...`);
    console.log(`  WHBAR Address: ${config.WHBAR_ADDRESS}`);
    console.log(`  Fee To Setter: ${config.FEE_TO_SETTER}`);
    console.log('');
    
    createEnvFile(config);
    console.log('');
    console.log('🚀 Bây giờ bạn có thể chạy deploy:');
    console.log('   npm run deploy:testnet');
}

if (require.main === module) {
    main();
}

module.exports = { createEnvFile };
