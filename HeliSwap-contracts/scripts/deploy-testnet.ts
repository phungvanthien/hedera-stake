// @ts-nocheck
import hardhat from 'hardhat';
import * as dotenv from 'dotenv';

dotenv.config();

async function deployToTestnet() {
	console.log('🚀 Deploying HeliSwap to Hedera Testnet...');
	
	// Lấy thông tin từ environment variables với fallback
	const whbarAddress = process.env.WHBAR_ADDRESS || '0x0000000000000000000000000000000000001c3D';
	let feeToSetter = process.env.FEE_TO_SETTER;
	
	// Check if feeToSetter is placeholder and handle it
	if (!feeToSetter || feeToSetter.includes('YOUR_')) {
		console.log('⚠️  FEE_TO_SETTER contains placeholder value. Using zero address to disable protocol fees.');
		console.log('   You can change this later by calling setFeeToSetter() function.');
		feeToSetter = '0x0000000000000000000000000000000000000000';
	}
	
	// Validate WHBAR address
	if (!whbarAddress || whbarAddress.includes('YOUR_')) {
		throw new Error('WHBAR_ADDRESS not properly set in .env file. Please set WHBAR contract address for testnet.');
	}

	console.log(`Using WHBAR Address: ${whbarAddress}`);
	console.log(`Using Fee Setter: ${feeToSetter}`);

	try {
		// Check account balance first
		const [signer] = await hardhat.hethers.getSigners();
		const balance = await signer.getBalance();
		console.log(`💰 Account Balance: ${balance.toString()} tHBAR`);
		
		if (balance.lt(10000000000)) { // Less than 100 tHBAR
			console.log('⚠️  Warning: Low balance. Deploy might fail due to insufficient fees.');
		}

		// Deploy Factory
		console.log(`\n📦 Deploying HeliSwap Factory...`);
		const HeliSwapFactory = await hardhat.hethers.getContractFactory("UniswapV2Factory");
		
		console.log(`Deploying with feeToSetter: ${feeToSetter}`);
		const factory = await HeliSwapFactory.deploy(feeToSetter, {
			gasLimit: 6000000  // Increase gas limit significantly
		});
		await factory.deployed();

		console.log(`✅ HeliSwap Factory deployed to: ${factory.address}`);

		// Deploy Router
		console.log(`\n🔄 Deploying HeliSwap Router...`);
		const HeliSwapRouter = await hardhat.hethers.getContractFactory("UniswapV2Router02");
		const router = await HeliSwapRouter.deploy(factory.address, whbarAddress, {
			gasLimit: 6000000  // Increase gas limit for router as well
		});
		await router.deployed();

		console.log(`✅ HeliSwap Router deployed to: ${router.address}`);

		// Summary
		console.log(`\n🎉 Deployment completed successfully!`);
		console.log(`📋 Summary:`);
		console.log(`   Factory Address: ${factory.address}`);
		console.log(`   Router Address:  ${router.address}`);
		console.log(`   WHBAR Address:   ${whbarAddress}`);
		console.log(`   Fee Setter:      ${feeToSetter}`);

		// Save addresses to file for easy reference
		const deploymentInfo = {
			factory: factory.address,
			router: router.address,
			whbar: whbarAddress,
			feeToSetter: feeToSetter,
			network: 'testnet',
			deployedAt: new Date().toISOString()
		};

		const fs = require('fs');
		fs.writeFileSync('./deployment-addresses.json', JSON.stringify(deploymentInfo, null, 2));
		console.log(`💾 Deployment info saved to: deployment-addresses.json`);

		return { router, factory };
	} catch (error) {
		console.error('❌ Deployment failed:', error);
		throw error;
	}
}

// Run deployment if this file is executed directly
if (require.main === module) {
	deployToTestnet()
		.then(() => {
			console.log('\n🎯 Next steps:');
			console.log('1. Update your frontend with the new contract addresses');
			console.log('2. Test the contracts by creating pairs and adding liquidity');
			console.log('3. Verify contracts on Hedera explorer if needed');
			process.exit(0);
		})
		.catch((error) => {
			console.error('❌ Deployment failed:', error);
			process.exit(1);
		});
}

module.exports = deployToTestnet;
