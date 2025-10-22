
# VSTA Token Approval Guide - FIXED

## Problem
INVALID_ALLOWANCE_SPENDER_ID error when approving VSTA token.

## Root Cause
Using EVM address instead of Hedera Account ID.

## Solution
Use the correct Hedera Account ID for Router contract.

## Correct Information
- VSTA Token ID: 0.0.7098743
- Router Account ID: 0.0.7098748 (NOT the EVM address)
- User Account: 0.0.6175751
- Approval Amount: 100000 (or higher)

## Step-by-Step Instructions

### Step 1: Open HashPack Wallet
- Make sure you are connected to Hedera Testnet
- Ensure your account 0.0.6175751 is active

### Step 2: Find VSTA Token
- Look for "Vista Token" in your token list
- Token ID: 0.0.7098743
- Click on the token

### Step 3: Give Allowance
- Click "Give Allowance" button
- Account ID: 0.0.7098748 (NOT the EVM address)
- Amount: 100000 (or higher)
- Confirm transaction

## Common Mistakes to Avoid
- Don't use: 0x00000000000000000000000000000000006c516c
- Use instead: 0.0.7098748
- Make sure amount is sufficient
- Check token is associated with your account

## After Successful Approval
- VSTA token will be approved for Router contract
- You can now add liquidity with VSTA/WHBAR
- CONTRACT_REVERT_EXECUTED error should be resolved
- Go to http://localhost:3000/create to test

## Test Instructions
1. Complete VSTA token approval with correct Account ID
2. Go to http://localhost:3000/create
3. Select VSTA and WHBAR tokens
4. Enter amounts (minimum 0.001 each)
5. Try adding liquidity
6. Check browser console for detailed logs

## Expected Results
- No more INVALID_ALLOWANCE_SPENDER_ID errors
- No more CONTRACT_REVERT_EXECUTED errors
- Successful liquidity addition
- VSTA/WHBAR pool creation
- LP tokens received
