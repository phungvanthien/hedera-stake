#!/bin/bash

# VSTA Staking Campaign Deployment Script
# This script helps deploy a VSTA staking campaign

echo "🚀 VSTA Staking Campaign Deployment"
echo "=================================="

# Colors for output
GREEN='\033[0;32m'
BLUE='\033[0;34m'
YELLOW='\033[1;33m'
RED='\033[0;31m'
NC='\033[0m' # No Color

# Configuration
VSTA_TOKEN_ID="0.0.7098743"
VSTA_TOKEN_ADDRESS="0x00000000000000000000000000000000006c5177"
WHBAR_ADDRESS="0x00000000000000000000000000000000004340cb"
FACTORY_ADDRESS="0x00000000000000000000000000000000006c516a"
DEPLOYER_ADDRESS="0x00000000000000000000000000000000005e3c07"
DEPLOYER_ACCOUNT="0.0.6175751"

echo -e "${BLUE}📋 Configuration:${NC}"
echo "   VSTA Token: $VSTA_TOKEN_ADDRESS ($VSTA_TOKEN_ID)"
echo "   WHBAR: $WHBAR_ADDRESS"
echo "   Factory: $FACTORY_ADDRESS"
echo "   Deployer: $DEPLOYER_ACCOUNT"
echo ""

# Check if we're in the right directory
if [ ! -f "HeliSwap-yield-farming/package.json" ]; then
    echo -e "${RED}❌ Please run this script from the project root directory${NC}"
    echo "Expected to find: HeliSwap-yield-farming/package.json"
    exit 1
fi

cd HeliSwap-yield-farming

echo -e "${YELLOW}🔍 Step 1: Checking prerequisites...${NC}"

# Check if .env file exists
if [ ! -f ".env" ]; then
    echo -e "${YELLOW}⚠️  .env file not found. Please ensure you have:${NC}"
    echo "   HEDERA_ACCOUNT_ID=$DEPLOYER_ACCOUNT"
    echo "   HEDERA_PRIVATE_KEY=your_private_key"
    echo ""
fi

echo -e "${YELLOW}🔍 Step 2: Looking for VSTA/WHBAR LP token...${NC}"

# Check if LP_TOKEN_ADDRESS is provided
if [ -z "$LP_TOKEN_ADDRESS" ]; then
    echo -e "${RED}❌ LP_TOKEN_ADDRESS not set${NC}"
    echo ""
    echo -e "${BLUE}📋 To get LP token address:${NC}"
    echo "1. Go to http://localhost:3000/create"
    echo "2. Select VSTA and WHBAR tokens"
    echo "3. Add liquidity to create the pool"
    echo "4. Get the LP token address from the transaction"
    echo ""
    echo -e "${BLUE}💡 Then run:${NC}"
    echo "LP_TOKEN_ADDRESS=0x... ./deploy-vsta-staking.sh"
    echo ""
    exit 1
fi

echo -e "${GREEN}✅ LP Token Address: $LP_TOKEN_ADDRESS${NC}"

echo -e "${YELLOW}🚀 Step 3: Deploying VSTA Staking Campaign...${NC}"

# Deploy campaign using hardhat
echo "Running campaign deployment..."
if npx hardhat deployCampaign \
    --factory "$FACTORY_ADDRESS" \
    --owner "$DEPLOYER_ADDRESS" \
    --token "$LP_TOKEN_ADDRESS" \
    --network testnet; then
    
    echo -e "${GREEN}✅ Campaign deployed successfully!${NC}"
    
    # Note: We'd need to capture the campaign address from the output
    # For now, provide next steps
    
    echo ""
    echo -e "${BLUE}📋 Next steps:${NC}"
    echo "1. Note the campaign address from the output above"
    echo "2. Enable VSTA rewards:"
    echo "   npx hardhat enableReward --campaign CAMPAIGN_ADDRESS --reward $VSTA_TOKEN_ADDRESS --duration 604800 --hts true --network testnet"
    echo ""
    echo "3. Send initial VSTA rewards:"
    echo "   npx hardhat sendReward --campaign CAMPAIGN_ADDRESS --reward $VSTA_TOKEN_ADDRESS --amount 10000000 --network testnet"
    echo ""
    echo "4. Associate VSTA token with campaign (if needed):"
    echo "   npx hardhat associateToken --accountid CAMPAIGN_ADDRESS --pk YOUR_PRIVATE_KEY --tokenid $VSTA_TOKEN_ID --network testnet"
    
else
    echo -e "${RED}❌ Campaign deployment failed${NC}"
    exit 1
fi

echo ""
echo -e "${GREEN}🎉 VSTA Staking Campaign setup completed!${NC}"
echo ""
echo -e "${BLUE}📋 For users to start staking:${NC}"
echo "1. Associate VSTA token:"
echo "   npx hardhat associateToken --accountid USER_ACCOUNT_ID --pk USER_PRIVATE_KEY --tokenid $VSTA_TOKEN_ID --network testnet"
echo ""
echo "2. Get VSTA/WHBAR LP tokens (add liquidity)"
echo "3. Stake LP tokens in the campaign"
echo "4. Earn VSTA rewards!"
