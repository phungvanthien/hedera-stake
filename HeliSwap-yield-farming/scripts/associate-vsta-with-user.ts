// @ts-nocheck
import hardhat from 'hardhat';

const associateHTS = require('./utils/associateTokens');

// VSTA Token Configuration
const VSTA_TOKEN_ID = '0.0.7098743';

async function associateVSTAWithUser(accountId: string, privateKey: string) {
  console.log(`🔗 Associating VSTA token (${VSTA_TOKEN_ID}) with user account: ${accountId}`);
  
  try {
    await associateHTS(accountId, privateKey, VSTA_TOKEN_ID);
    console.log(`✅ VSTA token successfully associated with ${accountId}`);
    console.log('\n📋 User can now:');
    console.log('1. Receive VSTA token rewards from staking');
    console.log('2. Stake LP tokens to earn VSTA rewards');
    console.log('3. Claim VSTA rewards from the staking contract');
    
  } catch (error) {
    console.error('❌ Failed to associate VSTA token:', error.message);
    
    if (error.message.includes('TOKEN_ALREADY_ASSOCIATED')) {
      console.log('ℹ️  VSTA token is already associated with this account');
    } else {
      console.log('\n🔧 Troubleshooting:');
      console.log('- Verify the account ID is correct');
      console.log('- Verify the private key is correct');
      console.log('- Ensure the account has HBAR for gas fees');
      throw error;
    }
  }
}

async function main() {
  const accountId = process.env.ACCOUNT_ID;
  const privateKey = process.env.PRIVATE_KEY;

  if (!accountId || !privateKey) {
    console.error('❌ Missing required environment variables');
    console.log('\nUsage:');
    console.log('ACCOUNT_ID=0.0.XXXXXX PRIVATE_KEY=0x... npx hardhat run scripts/associate-vsta-with-user.ts');
    console.log('\nOr use the hardhat task:');
    console.log(`npx hardhat associateToken --accountid 0.0.XXXXXX --pk 0x... --tokenid ${VSTA_TOKEN_ID}`);
    process.exit(1);
  }

  await associateVSTAWithUser(accountId, privateKey);
}

if (require.main === module) {
  main()
    .then(() => {
      console.log('\n✅ VSTA token association completed!');
      process.exit(0);
    })
    .catch((error) => {
      console.error('❌ Association failed:', error);
      process.exit(1);
    });
}

module.exports = associateVSTAWithUser;
