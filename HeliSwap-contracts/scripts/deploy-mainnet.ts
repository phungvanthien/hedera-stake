// @ts-nocheck
import hardhat from 'hardhat';
import * as dotenv from 'dotenv';

dotenv.config();

async function main() {
  const WHBAR = process.env.WHBAR_ADDRESS;
  const FEE_TO_SETTER = process.env.FEE_TO_SETTER;

  if (!WHBAR || !FEE_TO_SETTER) {
    throw new Error('Missing WHBAR_ADDRESS or FEE_TO_SETTER in environment');
  }

  console.log('🚀 Deploying HeliSwap to Hedera Mainnet...');
  console.log(`Using WHBAR Address: ${WHBAR}`);
  console.log(`Using Fee Setter:    ${FEE_TO_SETTER}`);

  const HeliSwapFactory = await hardhat.hethers.getContractFactory('UniswapV2Factory');
  console.log('📦 Deploying HeliSwap Factory...');
  const factory = await HeliSwapFactory.deploy(FEE_TO_SETTER);
  await factory.deployed();
  console.log(`✅ HeliSwap Factory deployed to: ${factory.address}`);

  const HeliSwapRouter = await hardhat.hethers.getContractFactory('UniswapV2Router02');
  console.log('🔄 Deploying HeliSwap Router...');
  const router = await HeliSwapRouter.deploy(factory.address, WHBAR);
  await router.deployed();
  console.log(`✅ HeliSwap Router deployed to: ${router.address}`);

  console.log('\n🎉 Deployment completed successfully!');
  console.log('📋 Summary:');
  console.log(`   Factory Address: ${factory.address}`);
  console.log(`   Router Address:  ${router.address}`);
  console.log(`   WHBAR Address:   ${WHBAR}`);
  console.log(`   Fee Setter:      ${FEE_TO_SETTER}`);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});


