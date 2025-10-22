
# 🔗 Manual VSTA-Router Association Guide

## Problem
New Router contract (0x00000000000000000000000000000000006c6592) needs to be associated with VSTA token (0.0.7098743).

## Solution
Associate VSTA token with new Router contract manually.

## Steps

### Step 1: Get Router Account ID
Router EVM Address: 0x00000000000000000000000000000000006c6592
Router Account ID: 0.0.7098748 (convert from EVM address)

### Step 2: Associate VSTA Token
1. Open HashPack wallet
2. Go to VSTA token (0.0.7098743)
3. Look for "Associate" or "Add Token" option
4. Associate with Router Account ID: 0.0.7098748
5. Confirm transaction

### Step 3: Verify Association
1. Go to: https://hashscan.io/testnet/account/0.0.7098748
2. Look for VSTA token (0.0.7098743) in token list
3. If found, association is successful

### Step 4: Test Liquidity
1. Restart frontend: yarn start:http
2. Go to: http://localhost:3000/create
3. Select VSTA and WHBAR tokens
4. Try adding liquidity
5. Should work without errors

## Expected Results
- VSTA token associated with Router contract
- Liquidity operations work correctly
- No more "[object Object]" errors
- Successful VSTA/WHBAR pool creation
