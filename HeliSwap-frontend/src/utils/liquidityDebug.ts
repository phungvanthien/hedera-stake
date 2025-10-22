// Debug helper để kiểm tra tại sao không thể add liquidity vào existing pools
import { ITokenData, IPoolData, ICreatePairData, IfaceInitialBalanceData } from '../interfaces/tokens';

export interface LiquidityDebugInfo {
  canAddLiquidity: boolean;
  issues: string[];
  suggestions: string[];
}

export const debugLiquidityIssues = (
  tokensData: { tokenA: ITokenData; tokenB: ITokenData },
  createPairData: ICreatePairData,
  tokenBalances: IfaceInitialBalanceData,
  approved: { tokenA: boolean; tokenB: boolean },
  selectedPoolData: IPoolData,
  userAssociatedTokens: string[]
): LiquidityDebugInfo => {
  const issues: string[] = [];
  const suggestions: string[] = [];
  let canAddLiquidity = true;

  // Check 1: Token amounts
  const { tokenAAmount, tokenBAmount } = createPairData;
  if (!tokenAAmount || parseFloat(tokenAAmount) === 0) {
    issues.push('Token A amount is missing or zero');
    suggestions.push('Enter amount for Token A');
    canAddLiquidity = false;
  }
  if (!tokenBAmount || parseFloat(tokenBAmount) === 0) {
    issues.push('Token B amount is missing or zero');
    suggestions.push('Enter amount for Token B');
    canAddLiquidity = false;
  }

  // Check 2: Token balances
  if (tokenBalances.tokenA && tokenAAmount && 
      !isNaN(parseFloat(tokenBalances.tokenA)) && 
      parseFloat(tokenBalances.tokenA) < parseFloat(tokenAAmount)) {
    issues.push(`Insufficient ${tokensData.tokenA.symbol} balance`);
    suggestions.push(`You have ${tokenBalances.tokenA} ${tokensData.tokenA.symbol}, need ${tokenAAmount}`);
    canAddLiquidity = false;
  }

  if (tokenBalances.tokenB && tokenBAmount && 
      !isNaN(parseFloat(tokenBalances.tokenB)) && 
      parseFloat(tokenBalances.tokenB) < parseFloat(tokenBAmount)) {
    issues.push(`Insufficient ${tokensData.tokenB.symbol} balance`);
    suggestions.push(`You have ${tokenBalances.tokenB} ${tokensData.tokenB.symbol}, need ${tokenBAmount}`);
    canAddLiquidity = false;
  }

  // Check 3: Token approval (for HTS and ERC20 tokens)
  if (tokensData.tokenA.hederaId && !approved.tokenA && tokensData.tokenA.type !== 'HBAR') {
    issues.push(`${tokensData.tokenA.symbol} needs approval`);
    suggestions.push(`Click "Approve ${tokensData.tokenA.symbol}" button`);
    canAddLiquidity = false;
  }

  if (tokensData.tokenB.hederaId && !approved.tokenB && tokensData.tokenB.type !== 'HBAR') {
    issues.push(`${tokensData.tokenB.symbol} needs approval`);
    suggestions.push(`Click "Approve ${tokensData.tokenB.symbol}" button`);
    canAddLiquidity = false;
  }

  // Check 4: Token association (for HTS tokens)
  if (tokensData.tokenA.type === 'HTS' && !userAssociatedTokens.includes(tokensData.tokenA.hederaId)) {
    issues.push(`${tokensData.tokenA.symbol} needs association`);
    suggestions.push(`Associate ${tokensData.tokenA.symbol} token to your account`);
    canAddLiquidity = false;
  }

  if (tokensData.tokenB.type === 'HTS' && !userAssociatedTokens.includes(tokensData.tokenB.hederaId)) {
    issues.push(`${tokensData.tokenB.symbol} needs association`);
    suggestions.push(`Associate ${tokensData.tokenB.symbol} token to your account`);
    canAddLiquidity = false;
  }

  // Check 5: Pool existence for existing pools
  if (Object.keys(selectedPoolData).length === 0 && tokenAAmount && tokenBAmount) {
    issues.push('Pool not found');
    suggestions.push('Verify that this token pair exists or create a new pool');
    canAddLiquidity = false;
  }

  // Check 6: Token data completeness
  if (Object.keys(tokensData.tokenA).length === 0) {
    issues.push('Token A data missing');
    suggestions.push('Select Token A');
    canAddLiquidity = false;
  }

  if (Object.keys(tokensData.tokenB).length === 0) {
    issues.push('Token B data missing');
    suggestions.push('Select Token B');
    canAddLiquidity = false;
  }

  return {
    canAddLiquidity,
    issues,
    suggestions
  };
};
