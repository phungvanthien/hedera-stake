// Contract Debug Utilities
// Enhanced debugging for contract execution issues

export interface ContractDebugInfo {
  contractAddress: string;
  functionName: string;
  parameters: any[];
  gasLimit: number;
  userAddress: string;
  timestamp: string;
}

export const logContractCall = (debugInfo: ContractDebugInfo) => {
  console.group('🔍 Contract Call Debug');
  console.log('📋 Contract Details:', {
    address: debugInfo.contractAddress,
    function: debugInfo.functionName,
    gasLimit: debugInfo.gasLimit,
    user: debugInfo.userAddress,
    timestamp: debugInfo.timestamp
  });
  
  console.log('📊 Parameters:', debugInfo.parameters);
  console.groupEnd();
};

export const parseContractError = (error: any): string => {
  if (!error) return 'Unknown error';
  
  // Handle different error formats
  if (typeof error === 'string') {
    return error;
  }
  
  if (typeof error === 'object') {
    // Check for common error patterns
    if (error.message) {
      return error.message;
    }
    
    if (error.reason) {
      return error.reason;
    }
    
    if (error.status) {
      return `Contract status error: ${error.status}`;
    }
    
    if (error.error) {
      return parseContractError(error.error);
    }
    
    // Handle wallet-specific error patterns
    if (error.errorDetails) {
      return parseContractError(error.errorDetails);
    }
    
    if (error.originalError) {
      return parseContractError(error.originalError);
    }
    
    if (error.originalResponse) {
      return parseContractError(error.originalResponse);
    }
    
    // Try to extract meaningful information from object
    const keys = Object.keys(error);
    if (keys.length > 0) {
      // Try to find the most meaningful property
      for (const key of ['message', 'reason', 'error', 'description', 'details']) {
        if (error[key] && typeof error[key] === 'string') {
          return error[key];
        }
      }
      
      // If no string properties found, try to stringify
      try {
        const errorStr = JSON.stringify(error);
        if (errorStr !== '{}' && errorStr !== 'null') {
          return errorStr;
        }
      } catch (e) {
        // Fallback
      }
    }
  }
  
  return 'Contract execution failed for an unknown reason';
};

export const validateContractParameters = (params: {
  tokenAAddress: string;
  tokenBAddress: string;
  tokenAAmount: string;
  tokenBAmount: string;
  userAddress: string;
}): { valid: boolean; errors: string[] } => {
  const errors: string[] = [];
  
  // Check addresses
  if (!params.tokenAAddress || params.tokenAAddress === '0x0000000000000000000000000000000000000000') {
    errors.push('Invalid Token A address');
  }
  
  if (!params.tokenBAddress || params.tokenBAddress === '0x0000000000000000000000000000000000000000') {
    errors.push('Invalid Token B address');
  }
  
  if (!params.userAddress || params.userAddress === '0x0000000000000000000000000000000000000000') {
    errors.push('Invalid user address');
  }
  
  // Check amounts
  if (!params.tokenAAmount || parseFloat(params.tokenAAmount) <= 0) {
    errors.push('Invalid Token A amount');
  }
  
  if (!params.tokenBAmount || parseFloat(params.tokenBAmount) <= 0) {
    errors.push('Invalid Token B amount');
  }
  
  return {
    valid: errors.length === 0,
    errors
  };
};

export const getContractErrorSuggestions = (error: string): string[] => {
  const suggestions: string[] = [];
  
  if (error.includes('INSUFFICIENT_BALANCE')) {
    suggestions.push('Check if you have enough token balance');
    suggestions.push('Ensure tokens are associated with your account');
  }
  
  if (error.includes('CONTRACT_REVERT_EXECUTED')) {
    suggestions.push('Token may not be approved for the router');
    suggestions.push('Check if the pool already exists');
    suggestions.push('Verify token addresses are correct');
  }
  
  if (error.includes('MAX_GAS_LIMIT_EXCEEDED')) {
    suggestions.push('Gas limit is too high for Hedera');
    suggestions.push('Try reducing the gas limit');
  }
  
  if (error.includes('INVALID_ACCOUNT')) {
    suggestions.push('Check if your wallet is properly connected');
    suggestions.push('Verify account ID is correct');
  }
  
  if (error.includes('TOKEN_NOT_ASSOCIATED')) {
    suggestions.push('Associate the token with your account first');
    suggestions.push('Use the "Associate Token" button');
  }
  
  if (error.includes('DUPLICATE_TRANSACTION')) {
    suggestions.push('Wait a few seconds and try again');
    suggestions.push('Transaction ID was already used');
  }
  
  if (error.includes('[object Object]') || error.includes('unknown reason')) {
    suggestions.push('Check browser console for detailed error logs');
    suggestions.push('Verify contract addresses in .env file');
    suggestions.push('Ensure network connection is stable');
    suggestions.push('Try reconnecting your wallet');
    suggestions.push('Check if wallet has sufficient HBAR for gas fees');
  }
  
  if (error.includes('Wallet returned error object') || error.includes('Transaction failed in wallet')) {
    suggestions.push('Check your wallet connection');
    suggestions.push('Ensure you have sufficient HBAR for gas fees');
    suggestions.push('Try reconnecting your wallet');
    suggestions.push('Check if the transaction was rejected in your wallet');
  }
  
  if (error.includes('Failed to get wallet signer') || error.includes('wallet is connected')) {
    suggestions.push('Reconnect your wallet');
    suggestions.push('Check if wallet extension is properly installed');
    suggestions.push('Try refreshing the page and reconnecting');
  }
  
  return suggestions;
};

export const debugAddLiquidityCall = (params: {
  tokenAAddress: string;
  tokenBAddress: string;
  tokenAAmount: string;
  tokenBAmount: string;
  userAddress: string;
  gasLimit: number;
  poolExists: boolean;
}) => {
  console.group('🚀 Add Liquidity Debug');
  
  // Validate parameters
  const validation = validateContractParameters(params);
  if (!validation.valid) {
    console.error('❌ Parameter validation failed:', validation.errors);
    console.groupEnd();
    return false;
  }
  
  // Log contract call details
  logContractCall({
    contractAddress: process.env.REACT_APP_ROUTER_ADDRESS || 'unknown',
    functionName: 'addLiquidity',
    parameters: [
      params.tokenAAddress,
      params.tokenBAddress,
      params.tokenAAmount,
      params.tokenBAmount
    ],
    gasLimit: params.gasLimit,
    userAddress: params.userAddress,
    timestamp: new Date().toISOString()
  });
  
  // Additional checks
  console.log('🔍 Additional Checks:', {
    routerAddress: process.env.REACT_APP_ROUTER_ADDRESS,
    whbarAddress: process.env.REACT_APP_WHBAR_ADDRESS,
    vstaAddress: process.env.REACT_APP_VSTA_TOKEN_ADDRESS,
    poolExists: params.poolExists,
    gasLimit: params.gasLimit,
    isVSTA: params.tokenAAddress === process.env.REACT_APP_VSTA_TOKEN_ADDRESS || 
            params.tokenBAddress === process.env.REACT_APP_VSTA_TOKEN_ADDRESS,
    isWHBAR: params.tokenAAddress === process.env.REACT_APP_WHBAR_ADDRESS || 
             params.tokenBAddress === process.env.REACT_APP_WHBAR_ADDRESS
  });
  
  console.groupEnd();
  return true;
};
