
# VSTA Token Approval Guide

## Problem
VSTA token (0.0.7098743) is not approved for Router contract (0x00000000000000000000000000000000006c516c).
This causes CONTRACT_REVERT_EXECUTED when adding liquidity.

## Solution
Approve VSTA token for Router contract in HashPack wallet.

## Step-by-Step Instructions

### Step 1: Open HashPack Wallet
- Make sure you are connected to Hedera Testnet
- Ensure your account 0.0.6175751 is active

### Step 2: Find VSTA Token
- Look for "Vista Token" in your token list
- Token ID: 0.0.7098743
- If not visible, add it manually

### Step 3: Approve VSTA Token
- Click on VSTA token
- Look for "Approve" or "Allowance" button
- If not visible, try these methods:
  - Go to token details page
  - Look for "Manage" or "Settings" option
  - Check for "Approve" or "Allowance" section

### Step 4: Set Approval Parameters
- Spender Address: 0x00000000000000000000000000000000006c516c
- Amount: 1000000000000 (1,000,000 VSTA with 3 decimals)
- Or use "Max" if available

### Step 5: Confirm Transaction
- Review the approval transaction
- Confirm in HashPack wallet
- Wait for transaction confirmation

## Alternative Methods

### Method 1: Direct Contract Interaction
- Go to Router contract on HashScan
- Use "Contract Execute" function
- Call "approve" function with parameters

### Method 2: Use Frontend Interface
- Go to http://localhost:3000/create
- Select VSTA token
- Frontend should prompt for approval
- Follow the approval flow

## After Approval
- VSTA token will be approved for Router contract
- You can now add liquidity with VSTA/WHBAR
- CONTRACT_REVERT_EXECUTED error should be resolved
- Go to http://localhost:3000/create to test

## Test Instructions
1. Complete VSTA token approval
2. Go to http://localhost:3000/create
3. Select VSTA and WHBAR tokens
4. Enter amounts (minimum 0.001 each)
5. Try adding liquidity
6. Check browser console for detailed logs

## Expected Results
- No more CONTRACT_REVERT_EXECUTED errors
- Successful liquidity addition
- VSTA/WHBAR pool creation
- LP tokens received
