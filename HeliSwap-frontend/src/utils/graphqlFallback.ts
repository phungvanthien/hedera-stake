// GraphQL fallback mechanism for when API is down
export const createFallbackPools = () => {
  return [
    {
      id: 'fallback-vsta-whbar',
      token0: {
        id: '0x00000000000000000000000000000000006c5177',
        symbol: 'VSTA',
        name: 'Vista Token',
        decimals: 3,
        totalSupply: '100000000',
        derivedHBAR: '0'
      },
      token1: {
        id: '0x00000000000000000000000000000000004340cb',
        symbol: 'WHBAR',
        name: 'Wrapped HBAR',
        decimals: 8,
        totalSupply: '50000000000000000',
        derivedHBAR: '1'
      },
      reserve0: '0',
      reserve1: '0',
      totalSupply: '0',
      reserveHBAR: '0',
      reserveUSD: '0',
      token0Price: '0',
      token1Price: '0',
      volumeUSD: '0',
      txCount: '0',
      createdAtTimestamp: Math.floor(Date.now() / 1000).toString(),
      liquidityProviderCount: '0'
    }
  ];
};

export const handleGraphQLError = (error: any) => {
  console.warn('🚨 GraphQL API connection failed, using fallback data');
  console.warn('Error details:', error);
  
  // Return fallback pools data
  return {
    poolsConsistingOf: createFallbackPools()
  };
};

export const isGraphQLDown = (error: any) => {
  if (!error) return false;
  
  const errorMessage = error.message || error.toString();
  return (
    errorMessage.includes('ERR_CONNECTION_CLOSED') ||
    errorMessage.includes('ERR_CONNECTION_REFUSED') ||
    errorMessage.includes('ERR_NETWORK') ||
    errorMessage.includes('Failed to fetch') ||
    errorMessage.includes('Network error')
  );
};
