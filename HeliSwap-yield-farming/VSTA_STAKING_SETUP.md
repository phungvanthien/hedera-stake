# 🚀 VSTA Staking Campaign Setup Guide

## 📋 Overview

This guide helps you deploy a complete VSTA staking campaign where users can stake VSTA/WHBAR LP tokens to earn VSTA rewards.

## 🎯 Architecture

- **Staking Token**: VSTA/WHBAR LP tokens (ERC20)
- **Reward Token**: VSTA tokens (HTS token)
- **Duration**: 7 days (configurable)
- **Reward Amount**: 10,000 VSTA tokens (configurable)

## 🔧 Prerequisites

1. **VSTA Token Created**: `0.0.7098743` (HTS token)
2. **VSTA/WHBAR Pool Created**: Must have liquidity pool created via HeliSwap frontend
3. **Factory Contract**: MultiRewards Factory deployed
4. **Sufficient VSTA Balance**: For reward distribution

## 🚀 Quick Start

### Option 1: Complete Automated Setup

```bash
# 1. Navigate to yield farming directory
cd HeliSwap-yield-farming

# 2. Install dependencies
npm install

# 3. Set up environment variables in .env
HEDERA_ACCOUNT_ID=0.0.6175751
HEDERA_PRIVATE_KEY=0xe3a79e534d40bf6b7e2bc4314ecc443ab42d5846852c58d9e676bc50150b8f24

# 4. Run complete setup (only if VSTA/WHBAR pool exists)
npx hardhat run scripts/deploy-complete-vsta-staking.ts --network testnet
```

### Option 2: Step-by-Step Setup

```bash
# 1. First, ensure VSTA/WHBAR liquidity pool exists
# Go to http://localhost:3000/create and add liquidity

# 2. Find the LP token address
npx hardhat run scripts/get-vsta-whbar-lp.ts --network testnet

# 3. Deploy staking campaign with specific LP address
LP_TOKEN_ADDRESS=0x... npx hardhat run scripts/deploy-vsta-staking-campaign.ts --network testnet
```

## 📊 Configuration

### Token Addresses
```bash
VSTA_TOKEN_ID=0.0.7098743
VSTA_TOKEN_ADDRESS=0x00000000000000000000000000000000006c5177
WHBAR_ADDRESS=0x00000000000000000000000000000000004340cb
```

### Campaign Settings (in scripts)
```typescript
const VSTA_REWARD_AMOUNT = '10000'; // 10,000 VSTA tokens (3 decimals)
const CAMPAIGN_DURATION = '604800'; // 7 days in seconds
```

## 🎯 User Setup (Required for Each User)

After the campaign is deployed, each user needs to:

### 1. Associate VSTA Token
```bash
# Using hardhat task
npx hardhat associateToken \
  --accountid 0.0.USER_ACCOUNT_ID \
  --pk 0xUSER_PRIVATE_KEY \
  --tokenid 0.0.7098743 \
  --network testnet

# Or using script
ACCOUNT_ID=0.0.USER_ACCOUNT_ID \
PRIVATE_KEY=0xUSER_PRIVATE_KEY \
npx hardhat run scripts/associate-vsta-with-user.ts --network testnet
```

### 2. Get LP Tokens
- Go to HeliSwap frontend: `http://localhost:3000/create`
- Select VSTA and WHBAR tokens
- Add liquidity to get LP tokens

### 3. Stake LP Tokens
- Approve LP tokens for staking contract
- Stake LP tokens in the campaign
- Start earning VSTA rewards!

## 📁 Generated Files

After successful deployment, you'll get:

- `vsta-staking-campaign.json`: Campaign configuration and addresses
- `deployment-addresses.json`: Factory and infrastructure addresses

## 🔍 Verification

Verify the campaign deployment:

```bash
# Check campaign info
npx hardhat run scripts/05-campaign-info.ts --network testnet

# Check if users can stake
# (Use frontend or direct contract calls)
```

## 🛠️ Troubleshooting

### Common Issues

1. **LP Token Not Found**
   ```
   Error: VSTA/WHBAR LP token not found!
   ```
   **Solution**: Create the liquidity pool first via frontend

2. **Association Failed**
   ```
   Error: TOKEN_ALREADY_ASSOCIATED
   ```
   **Solution**: Token is already associated (this is normal)

3. **Insufficient Balance**
   ```
   Error: Insufficient VSTA balance
   ```
   **Solution**: Ensure deployer has enough VSTA tokens for rewards

### Manual Steps

If automated scripts fail, you can run steps manually:

```bash
# 1. Deploy Factory (if needed)
npx hardhat deployFactory --network testnet

# 2. Deploy Campaign
npx hardhat deployCampaign \
  --factory 0xFACTORY_ADDRESS \
  --owner 0xOWNER_ADDRESS \
  --token 0xLP_TOKEN_ADDRESS \
  --network testnet

# 3. Enable Rewards
npx hardhat enableReward \
  --campaign 0xCAMPAIGN_ADDRESS \
  --reward 0x00000000000000000000000000000000006c5177 \
  --duration 604800 \
  --hts true \
  --network testnet

# 4. Send Rewards
npx hardhat sendReward \
  --campaign 0xCAMPAIGN_ADDRESS \
  --reward 0x00000000000000000000000000000000006c5177 \
  --amount 10000000 \
  --network testnet
```

## 🔗 Frontend Integration

Add the deployed campaign address to your frontend configuration:

```javascript
// Add to your frontend .env or config
REACT_APP_VSTA_STAKING_CAMPAIGN=0xCAMPAIGN_ADDRESS
```

## 📈 Monitoring

- **Campaign Address**: Check deployment logs
- **User Staking**: Monitor via contract events
- **Rewards Distribution**: Track via reward events

## 🎉 Success Indicators

✅ Campaign deployed successfully
✅ VSTA rewards enabled
✅ Users can associate VSTA token
✅ Users can stake LP tokens
✅ Users earn VSTA rewards

---

**Note**: Always test on testnet first before deploying to mainnet!
