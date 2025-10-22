// @ts-nocheck
import hardhat from 'hardhat';

const deployCampaignFromFactory = require('./02-deploy-campaign');
const enableRewards = require('./03-enable-rewards');
const sendRewards = require('./04-send-reward');
const approveToken = require('./utils/approveToken');

export const addressToId = (tokenAddress: string) => {
  return hardhat.hethers.utils.asAccountString(tokenAddress);
};

export const idToAddress = (tokenId: string) => {
  return hardhat.hethers.utils.getChecksumAddress(hardhat.hethers.utils.getAddressFromAccount(tokenId));
};

// VSTA/WHBAR Staking Campaign Configuration
const VSTA_TOKEN_ID = '0.0.7098743'; // VSTA Token ID
const VSTA_TOKEN_ADDRESS = '0x00000000000000000000000000000000006c5177'; // VSTA Token Address
const WHBAR_ADDRESS = '0x00000000000000000000000000000000004340cb'; // Updated WHBAR Address
const VSTA_REWARD_AMOUNT = '10000'; // 10,000 VSTA tokens as reward (with 3 decimals)
const CAMPAIGN_DURATION = '604800'; // 7 days in seconds

async function deployVSTAStakingCampaign(
  factoryAddress: string,
  lpTokenAddress: string, // VSTA/WHBAR LP Token address
) {
  console.log('🚀 Starting VSTA Staking Campaign Deployment...');
  console.log('📋 Parameters:');
  console.log(`   Factory: ${factoryAddress}`);
  console.log(`   LP Token: ${lpTokenAddress}`);
  console.log(`   VSTA Token: ${VSTA_TOKEN_ADDRESS} (${VSTA_TOKEN_ID})`);
  console.log(`   VSTA Reward: ${VSTA_REWARD_AMOUNT} VSTA`);
  console.log(`   Duration: ${CAMPAIGN_DURATION} seconds (7 days)`);

  const deployer = (await hardhat.hethers.getSigners())[0];
  const deployerId = addressToId(deployer.address);
  const deployerPk = deployer.identity.privateKey;

  console.log(`\n👤 Deployer: ${deployerId} (${deployer.address})`);

  try {
    // Step 1: Deploy new Campaign using Factory
    console.log('\n⚙️ Step 1: Deploying MultiRewards contract...');
    const campaign = await deployCampaignFromFactory(factoryAddress, deployer.address, lpTokenAddress);
    const campaignId = addressToId(campaign);

    // Step 2: Associate VSTA token with deployer account (if not already associated)
    console.log('\n⚙️ Step 2: Ensuring VSTA token association...');
    try {
      const { HTS } = require('../utils/HTS');
      await HTS.associateWithTokenWithExplicitPK(deployerPk, deployerId, VSTA_TOKEN_ID);
      console.log(`✅ VSTA token ${VSTA_TOKEN_ID} associated with ${deployerId}`);
    } catch (error) {
      console.log(`⚠️  VSTA association may already exist: ${error.message}`);
    }

    // Step 3: Approve VSTA tokens for the campaign contract
    console.log('\n⚙️ Step 3: Approving VSTA tokens for campaign...');
    const vstaAmountWei = hardhat.hethers.utils.parseUnits(VSTA_REWARD_AMOUNT, 3); // VSTA has 3 decimals
    await approveToken(deployerId, deployerPk, campaignId, VSTA_TOKEN_ID, vstaAmountWei.toString());

    // Step 4: Enable VSTA rewards in the campaign
    console.log('\n⚙️ Step 4: Enabling VSTA rewards...');
    await enableRewards(campaign, VSTA_TOKEN_ADDRESS, CAMPAIGN_DURATION, true); // true = isHTS

    // Step 5: Send VSTA rewards to the campaign
    console.log('\n⚙️ Step 5: Sending VSTA rewards to campaign...');
    await sendRewards(campaign, VSTA_TOKEN_ADDRESS, vstaAmountWei.toString());

    console.log('\n🎉 VSTA Staking Campaign deployed successfully!');
    console.log('📊 Campaign Details:');
    console.log(`   Campaign Address: ${campaign}`);
    console.log(`   Campaign ID: ${campaignId}`);
    console.log(`   Staking Token (LP): ${lpTokenAddress}`);
    console.log(`   Reward Token: ${VSTA_TOKEN_ADDRESS} (VSTA)`);
    console.log(`   Reward Amount: ${VSTA_REWARD_AMOUNT} VSTA`);
    console.log(`   Duration: 7 days`);

    console.log('\n📋 Next Steps:');
    console.log('1. Users need to associate VSTA token with their accounts:');
    console.log(`   npx hardhat associateToken --accountid USER_ACCOUNT_ID --pk USER_PRIVATE_KEY --tokenid ${VSTA_TOKEN_ID}`);
    console.log('2. Users need to approve LP tokens for staking');
    console.log('3. Users can stake LP tokens to earn VSTA rewards');

    return {
      campaignAddress: campaign,
      campaignId: campaignId,
      stakingToken: lpTokenAddress,
      rewardToken: VSTA_TOKEN_ADDRESS,
      rewardTokenId: VSTA_TOKEN_ID,
      rewardAmount: VSTA_REWARD_AMOUNT,
      duration: CAMPAIGN_DURATION
    };

  } catch (error) {
    console.error('❌ Error deploying VSTA staking campaign:', error);
    throw error;
  }
}

async function main() {
  // Configuration - update these addresses based on your deployment
  const FACTORY_ADDRESS = process.env.FACTORY_ADDRESS || '0x00000000000000000000000000000000006c516a';
  const LP_TOKEN_ADDRESS = process.env.LP_TOKEN_ADDRESS; // This should be the VSTA/WHBAR LP token address

  if (!LP_TOKEN_ADDRESS) {
    console.error('❌ Error: LP_TOKEN_ADDRESS environment variable is required');
    console.log('Please provide the VSTA/WHBAR LP token address:');
    console.log('LP_TOKEN_ADDRESS=0x... npx hardhat run scripts/deploy-vsta-staking-campaign.ts');
    process.exit(1);
  }

  await deployVSTAStakingCampaign(FACTORY_ADDRESS, LP_TOKEN_ADDRESS);
}

if (require.main === module) {
  main()
    .then(() => process.exit(0))
    .catch((error) => {
      console.error(error);
      process.exit(1);
    });
}

module.exports = deployVSTAStakingCampaign;
