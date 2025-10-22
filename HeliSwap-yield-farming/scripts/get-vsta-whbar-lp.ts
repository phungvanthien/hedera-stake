// @ts-nocheck
import hardhat from 'hardhat';

// Contract addresses from deployed contracts
const FACTORY_ADDRESS = process.env.FACTORY_ADDRESS || '0x00000000000000000000000000000000006c516a';
const VSTA_TOKEN_ADDRESS = '0x00000000000000000000000000000000006c5177';
const WHBAR_ADDRESS = '0x00000000000000000000000000000000004340cb';

async function getVSTAWHBARLPAddress() {
  try {
    console.log('🔍 Looking for VSTA/WHBAR LP token address...');
    
    // Get Factory contract instance
    const Factory = await hardhat.hethers.getContractAt('Factory', FACTORY_ADDRESS);
    
    // For Uniswap V2 style DEX, we need to get the pair address from Factory
    // Let's try to call getPair function if it exists
    try {
      // Try to get pair address using getPair function (Uniswap V2 style)
      const pairAddress1 = await Factory.getPair(VSTA_TOKEN_ADDRESS, WHBAR_ADDRESS, { gasLimit: 100_000 });
      if (pairAddress1 && pairAddress1 !== '0x0000000000000000000000000000000000000000') {
        console.log(`✅ Found VSTA/WHBAR LP: ${pairAddress1}`);
        return pairAddress1;
      }
    } catch (error) {
      console.log('getPair method not available or failed, trying alternative...');
    }

    try {
      // Try reverse order
      const pairAddress2 = await Factory.getPair(WHBAR_ADDRESS, VSTA_TOKEN_ADDRESS, { gasLimit: 100_000 });
      if (pairAddress2 && pairAddress2 !== '0x0000000000000000000000000000000000000000') {
        console.log(`✅ Found WHBAR/VSTA LP: ${pairAddress2}`);
        return pairAddress2;
      }
    } catch (error) {
      console.log('getPair method failed for reverse order');
    }

    // If getPair doesn't work, we might need to check if the LP token was created
    // and look through campaigns or check if we can determine from other means
    console.log('⚠️  Could not automatically find VSTA/WHBAR LP token');
    console.log('Please create the VSTA/WHBAR pool first using the frontend, then check:');
    console.log('1. Go to http://localhost:3000/create');
    console.log('2. Select VSTA and WHBAR tokens');
    console.log('3. Add liquidity to create the pool');
    console.log('4. The LP token address will be displayed');
    
    return null;

  } catch (error) {
    console.error('❌ Error finding LP token:', error);
    return null;
  }
}

async function main() {
  const lpAddress = await getVSTAWHBARLPAddress();
  
  if (lpAddress) {
    console.log('\n📋 Use this LP token address for staking campaign:');
    console.log(`export LP_TOKEN_ADDRESS=${lpAddress}`);
    console.log(`npx hardhat run scripts/deploy-vsta-staking-campaign.ts --env LP_TOKEN_ADDRESS=${lpAddress}`);
  }
}

if (require.main === module) {
  main()
    .then(() => process.exit(0))
    .catch((error) => {
      console.error(error);
      process.exit(1);
    });
}

module.exports = getVSTAWHBARLPAddress;
