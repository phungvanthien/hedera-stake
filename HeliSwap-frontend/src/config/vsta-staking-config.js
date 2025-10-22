// VSTA Staking Campaign Configuration
// This file contains all the necessary information for VSTA staking integration

export const VSTA_STAKING_CONFIG = {
  // VSTA Token Information
  vstaToken: {
    address: '0x00000000000000000000000000000000006c5177',
    tokenId: '0.0.7098743',
    name: 'Vista Token',
    symbol: 'VSTA',
    decimals: 3,
    maxSupply: 100000
  },

  // WHBAR Token Information  
  whbarToken: {
    address: '0x00000000000000000000000000000000004340cb',
    name: 'Wrapped HBAR',
    symbol: 'WHBAR',
    decimals: 8
  },

  // Deployed Contracts
  contracts: {
    factory: '0x00000000000000000000000000000000006c516a',
    router: '0x00000000000000000000000000000000006c516c',
    whbar: '0x00000000000000000000000000000000004340cb'
  },

  // Campaign Settings
  campaign: {
    name: 'VSTA Rewards Campaign',
    description: 'Stake VSTA/WHBAR LP tokens to earn VSTA rewards',
    rewardToken: '0x00000000000000000000000000000000006c5177', // VSTA address
    rewardTokenId: '0.0.7098743', // VSTA token ID
    rewardAmount: '10000', // 10,000 VSTA tokens (human readable)
    rewardAmountWei: '10000000', // 10,000 VSTA tokens (wei with 3 decimals)
    duration: 604800, // 7 days in seconds
    isHTSReward: true // VSTA is HTS token
  },

  // Frontend URLs
  urls: {
    createPool: '/create/VSTA/WHBAR',
    farms: '/farms',
    home: '/'
  },

  // Deployment Status
  deployment: {
    status: 'ready_to_deploy',
    lastUpdated: '2025-10-21T18:40:00.000Z',
    nextStep: 'Create VSTA/WHBAR liquidity pool first via frontend'
  },

  // User Instructions
  instructions: {
    associateToken: {
      description: 'Associate VSTA token with user account before staking',
      command: 'npx hardhat associateToken --accountid USER_ACCOUNT_ID --pk USER_PRIVATE_KEY --tokenid 0.0.7098743 --network testnet'
    },
    getLPTokens: {
      description: 'Add liquidity to get VSTA/WHBAR LP tokens',
      url: 'http://localhost:3000/create/VSTA/WHBAR'
    },
    stakeFlow: [
      '1. Associate VSTA token with your wallet account',
      '2. Add liquidity to VSTA/WHBAR pool to get LP tokens',
      '3. Approve LP tokens for the staking contract', 
      '4. Stake LP tokens to start earning VSTA rewards',
      '5. Claim VSTA rewards periodically'
    ]
  }
};

// Helper functions for VSTA staking
export const VSTA_STAKING_HELPERS = {
  // Check if address is VSTA token
  isVSTAToken: (address) => {
    return address?.toLowerCase() === VSTA_STAKING_CONFIG.vstaToken.address.toLowerCase();
  },

  // Check if address is WHBAR token
  isWHBARToken: (address) => {
    return address?.toLowerCase() === VSTA_STAKING_CONFIG.whbarToken.address.toLowerCase();
  },

  // Get VSTA token info
  getVSTATokenInfo: () => VSTA_STAKING_CONFIG.vstaToken,

  // Get campaign info
  getCampaignInfo: () => VSTA_STAKING_CONFIG.campaign,

  // Check if we need VSTA/WHBAR LP token
  needsVSTALP: (stakingTokenAddress) => {
    // This would need to be updated when we get the actual LP token address
    return true; // For now, assume we need it
  }
};

export default VSTA_STAKING_CONFIG;
