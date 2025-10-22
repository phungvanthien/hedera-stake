// @ts-nocheck
import hardhat from 'hardhat';
import fs from 'fs';
import path from 'path';

const deployFactory = require('./01-deploy-factory');
const deployCampaignFromFactory = require('./02-deploy-campaign');
const enableRewards = require('./03-enable-rewards');
const sendRewards = require('./04-send-reward');
const approveToken = require('./utils/approveToken');

// Configuration
const VSTA_TOKEN_ID = '0.0.7098743';
const VSTA_TOKEN_ADDRESS = '0x00000000000000000000000000000000006c5177';
const WHBAR_ADDRESS = '0x00000000000000000000000000000000004340cb';
const VSTA_REWARD_AMOUNT = '10000'; // 10,000 VSTA tokens (3 decimals)
const CAMPAIGN_DURATION = '604800'; // 7 days

export const addressToId = (tokenAddress: string) => {
  return hardhat.hethers.utils.asAccountString(tokenAddress);
};

async function getOrDeployFactory() {
  // Check if we have a deployed factory address
  const deploymentPath = path.join(__dirname, '../deployment-addresses.json');
  
  try {
    if (fs.existsSync(deploymentPath)) {
      const deployment = JSON.parse(fs.readFileSync(deploymentPath, 'utf8'));
      if (deployment.factory) {
        console.log(`📋 Using existing Factory: ${deployment.factory}`);
        return deployment.factory;
      }
    }
  } catch (error) {
    console.log('⚠️  Could not read deployment addresses, deploying new Factory...');
  }

  // Deploy new Factory
  console.log('⚙️ Deploying new Factory contract...');
  const Factory = await hardhat.hethers.getContractFactory('Factory');
  const factory = await Factory.deploy(WHBAR_ADDRESS);
  await factory.deployed();

  console.log(`✅ Factory deployed: ${factory.address}`);
  
  // Save deployment info
  const deploymentInfo = {
    factory: factory.address,
    whbar: WHBAR_ADDRESS,
    vstaToken: VSTA_TOKEN_ADDRESS,
    network: hardhat.network.name,
    deployedAt: new Date().toISOString()
  };
  
  fs.writeFileSync(deploymentPath, JSON.stringify(deploymentInfo, null, 2));
  console.log(`📄 Deployment info saved to ${deploymentPath}`);
  
  return factory.address;
}

async function findLPTokenAddress(factoryAddress: string) {
  console.log('🔍 Looking for VSTA/WHBAR LP token...');
  
  try {
    const Factory = await hardhat.hethers.getContractAt('Factory', factoryAddress);
    
    // Try to get pair address
    const pairAddress = await Factory.getPair(VSTA_TOKEN_ADDRESS, WHBAR_ADDRESS, { gasLimit: 100_000 });
    
    if (pairAddress && pairAddress !== '0x0000000000000000000000000000000000000000') {
      console.log(`✅ Found VSTA/WHBAR LP: ${pairAddress}`);
      return pairAddress;
    }
    
    // Try reverse order
    const pairAddress2 = await Factory.getPair(WHBAR_ADDRESS, VSTA_TOKEN_ADDRESS, { gasLimit: 100_000 });
    if (pairAddress2 && pairAddress2 !== '0x0000000000000000000000000000000000000000') {
      console.log(`✅ Found WHBAR/VSTA LP: ${pairAddress2}`);
      return pairAddress2;
    }
    
  } catch (error) {
    console.log('⚠️  Could not find LP token automatically');
  }
  
  throw new Error(`
❌ VSTA/WHBAR LP token not found!

Please create the VSTA/WHBAR liquidity pool first:
1. Go to http://localhost:3000/create
2. Select VSTA and WHBAR tokens
3. Add liquidity to create the pool
4. Then run this script again

Or provide the LP token address manually:
LP_TOKEN_ADDRESS=0x... npx hardhat run scripts/deploy-complete-vsta-staking.ts
  `);
}

async function deployVSTAStakingCampaign() {
  console.log('🚀 Starting Complete VSTA Staking Campaign Setup...');
  console.log('📋 Configuration:');
  console.log(`   VSTA Token: ${VSTA_TOKEN_ADDRESS} (${VSTA_TOKEN_ID})`);
  console.log(`   WHBAR: ${WHBAR_ADDRESS}`);
  console.log(`   Reward Amount: ${VSTA_REWARD_AMOUNT} VSTA`);
  console.log(`   Duration: 7 days`);

  const deployer = (await hardhat.hethers.getSigners())[0];
  const deployerId = addressToId(deployer.address);
  const deployerPk = deployer.identity.privateKey;

  console.log(`\n👤 Deployer: ${deployerId} (${deployer.address})`);

  try {
    // Step 1: Get or deploy Factory
    const factoryAddress = await getOrDeployFactory();

    // Step 2: Find LP token address
    const lpTokenAddress = process.env.LP_TOKEN_ADDRESS || await findLPTokenAddress(factoryAddress);
    
    if (!lpTokenAddress) {
      throw new Error('❌ LP token address is required');
    }

    // Step 3: Deploy Campaign
    console.log('\n⚙️ Step 3: Deploying MultiRewards Campaign...');
    const campaign = await deployCampaignFromFactory(factoryAddress, deployer.address, lpTokenAddress);
    const campaignId = addressToId(campaign);

    // Step 4: Associate VSTA with deployer
    console.log('\n⚙️ Step 4: Associating VSTA token...');
    try {
      const { HTS } = require('../utils/HTS');
      await HTS.associateWithTokenWithExplicitPK(deployerPk, deployerId, VSTA_TOKEN_ID);
      console.log(`✅ VSTA token associated with ${deployerId}`);
    } catch (error) {
      console.log(`⚠️  VSTA association: ${error.message}`);
    }

    // Step 5: Approve VSTA tokens
    console.log('\n⚙️ Step 5: Approving VSTA tokens for campaign...');
    const vstaAmountWei = hardhat.hethers.utils.parseUnits(VSTA_REWARD_AMOUNT, 3);
    await approveToken(deployerId, deployerPk, campaignId, VSTA_TOKEN_ID, vstaAmountWei.toString());

    // Step 6: Enable VSTA rewards
    console.log('\n⚙️ Step 6: Enabling VSTA rewards...');
    await enableRewards(campaign, VSTA_TOKEN_ADDRESS, CAMPAIGN_DURATION, true); // true = isHTS

    // Step 7: Send VSTA rewards
    console.log('\n⚙️ Step 7: Sending VSTA rewards...');
    await sendRewards(campaign, VSTA_TOKEN_ADDRESS, vstaAmountWei.toString());

    // Save campaign info
    const campaignInfo = {
      campaignAddress: campaign,
      campaignId: campaignId,
      factoryAddress: factoryAddress,
      stakingToken: lpTokenAddress,
      rewardToken: VSTA_TOKEN_ADDRESS,
      rewardTokenId: VSTA_TOKEN_ID,
      rewardAmount: VSTA_REWARD_AMOUNT,
      duration: CAMPAIGN_DURATION,
      network: hardhat.network.name,
      deployedAt: new Date().toISOString()
    };

    const campaignPath = path.join(__dirname, '../vsta-staking-campaign.json');
    fs.writeFileSync(campaignPath, JSON.stringify(campaignInfo, null, 2));

    console.log('\n🎉 VSTA Staking Campaign deployed successfully!');
    console.log('📊 Campaign Details:');
    console.log(`   Campaign Address: ${campaign}`);
    console.log(`   Campaign ID: ${campaignId}`);
    console.log(`   Factory: ${factoryAddress}`);
    console.log(`   Staking Token (LP): ${lpTokenAddress}`);
    console.log(`   Reward Token: ${VSTA_TOKEN_ADDRESS} (VSTA)`);
    console.log(`   Reward Amount: ${VSTA_REWARD_AMOUNT} VSTA`);
    console.log(`   Duration: 7 days`);
    console.log(`   Network: ${hardhat.network.name}`);

    console.log('\n📋 Next Steps for Users:');
    console.log('1. Associate VSTA token with user account:');
    console.log(`   npx hardhat associateToken --accountid USER_ACCOUNT_ID --pk USER_PRIVATE_KEY --tokenid ${VSTA_TOKEN_ID}`);
    console.log('2. Get VSTA/WHBAR LP tokens (provide liquidity to the pool)');
    console.log('3. Approve LP tokens for the staking contract');
    console.log('4. Stake LP tokens to earn VSTA rewards!');

    console.log('\n🔗 Integration with Frontend:');
    console.log(`   Add this campaign address to your frontend: ${campaign}`);

    return campaignInfo;

  } catch (error) {
    console.error('❌ Error deploying VSTA staking campaign:', error);
    throw error;
  }
}

async function main() {
  await deployVSTAStakingCampaign();
}

if (require.main === module) {
  main()
    .then(() => {
      console.log('\n✅ Complete VSTA Staking Campaign setup finished!');
      process.exit(0);
    })
    .catch((error) => {
      console.error('❌ Setup failed:', error);
      process.exit(1);
    });
}

module.exports = deployVSTAStakingCampaign;
