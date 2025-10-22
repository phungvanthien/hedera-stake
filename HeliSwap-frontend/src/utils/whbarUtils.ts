// Utility để tối ưu hóa token loading cho WHBAR và VSTA
import { ITokenData, TokenType } from '../interfaces/tokens';

// Pre-populated WHBAR token data từ local tokenlist
export const getWHBARTokenData = (): ITokenData => {
  const whbarAddress = process.env.REACT_APP_WHBAR_ADDRESS || '0x00000000000000000000000000000000004340cb';
  
  return {
    hederaId: '', // Sẽ được fill từ GraphQL nếu cần
    name: 'Wrapped HBAR',
    symbol: 'WHBAR', 
    address: whbarAddress,
    decimals: 8,
    type: TokenType.ERC20,
    keys: {
      adminKey: false,
      freezeKey: false,
      kycKey: false,
      pauseKey: false,
      supplyKey: false,
      wipeKey: false,
      feeScheduleKey: false,
    },
    hasFees: false,
  };
};

// Pre-populated VSTA token data từ local tokenlist
export const getVSTATokenData = (): ITokenData => {
  const vstaAddress = process.env.REACT_APP_VSTA_TOKEN_ADDRESS || '0x00000000000000000000000000000000006c5177';
  const vstaTokenId = process.env.REACT_APP_VSTA_TOKEN_ID || '0.0.7098743';
  
  return {
    hederaId: vstaTokenId,
    name: 'Vista Token',
    symbol: 'VSTA',
    address: vstaAddress,
    decimals: 3,
    type: TokenType.HTS, // VSTA là HTS token
    keys: {
      adminKey: false,
      freezeKey: false,
      kycKey: false,
      pauseKey: false,
      supplyKey: false,
      wipeKey: false,
      feeScheduleKey: false,
    },
    hasFees: false,
  };
};

// Helper để check xem có phải WHBAR address không
export const isWHBARAddress = (address: string): boolean => {
  const whbarAddress = process.env.REACT_APP_WHBAR_ADDRESS || '0x00000000000000000000000000000000004340cb';
  return address.toLowerCase() === whbarAddress.toLowerCase();
};

// Helper để check xem có phải WHBAR symbol không  
export const isWHBARSymbol = (symbol: string): boolean => {
  return symbol.toUpperCase() === 'WHBAR';
};

// Helper để check xem có phải VSTA address không
export const isVSTAAddress = (address: string): boolean => {
  const vstaAddress = process.env.REACT_APP_VSTA_TOKEN_ADDRESS || '0x00000000000000000000000000000000006c5177';
  return address.toLowerCase() === vstaAddress.toLowerCase();
};

// Helper để check xem có phải VSTA symbol không  
export const isVSTASymbol = (symbol: string): boolean => {
  return symbol.toUpperCase() === 'VSTA';
};

// Unified function để get fast token data
export const getFastTokenData = (tokenParam: string): ITokenData | null => {
  if (isWHBARAddress(tokenParam) || isWHBARSymbol(tokenParam)) {
    return getWHBARTokenData();
  }
  if (isVSTAAddress(tokenParam) || isVSTASymbol(tokenParam)) {
    return getVSTATokenData();
  }
  return null;
};
