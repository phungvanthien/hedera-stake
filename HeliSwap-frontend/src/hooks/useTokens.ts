import { useEffect, useState } from 'react';
import { ITokenData } from '../interfaces/tokens';

import { QueryHookOptions, useQuery } from '@apollo/client';
import { GET_TOKENS } from '../GraphQL/Queries';
import { getProcessedTokens, NATIVE_TOKEN } from '../utils/tokenUtils';
import { getWHBARTokenData, getVSTATokenData } from '../utils/whbarUtils';
import { REFRESH_TIME } from '../constants';

const useTokens = (useQueryOptions: QueryHookOptions = {}) => {
  // Pre-populate with fast loading tokens for immediate availability
  const [tokens, setTokens] = useState<ITokenData[]>([NATIVE_TOKEN, getWHBARTokenData(), getVSTATokenData()]);

  const { loading, data, error, startPolling, stopPolling } = useQuery(GET_TOKENS, {
    ...useQueryOptions,
    // Add timeout to prevent hanging
    errorPolicy: 'all',
    notifyOnNetworkStatusChange: false,
  });

  useEffect(() => {
    startPolling(useQueryOptions.pollInterval || REFRESH_TIME);
    return () => {
      stopPolling();
    };
  }, [startPolling, stopPolling, useQueryOptions]);

  useEffect(() => {
    if (data) {
      const { getTokensData } = data;

      if (getTokensData.length > 0) {
        const foundTokenDataList = getProcessedTokens(getTokensData);
        
        // Merge with pre-populated fast tokens, avoiding duplicates
        const fastTokens = [NATIVE_TOKEN, getWHBARTokenData(), getVSTATokenData()];
        const allTokens = [...fastTokens];
        
        foundTokenDataList.forEach(token => {
          const isDuplicate = allTokens.some(fastToken => 
            fastToken.address?.toLowerCase() === token.address?.toLowerCase() ||
            fastToken.symbol === token.symbol
          );
          if (!isDuplicate) {
            allTokens.push(token);
          }
        });

        setTokens(allTokens);
      } else {
        // Keep pre-populated tokens even if GraphQL fails
        setTokens([NATIVE_TOKEN, getWHBARTokenData(), getVSTATokenData()]);
      }
    }
  }, [data]);

  return { tokens, loading, error };
};

export default useTokens;
