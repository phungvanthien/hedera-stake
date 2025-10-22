// Debug script để kiểm tra token search issue
console.log('🔍 Debug Token Search Issue...');

// Check environment variables
console.log('Environment variables:');
console.log('REACT_APP_WHBAR_ADDRESS:', process.env.REACT_APP_WHBAR_ADDRESS);
console.log('REACT_APP_VSTA_TOKEN_ADDRESS:', process.env.REACT_APP_VSTA_TOKEN_ADDRESS);
console.log('REACT_APP_NETWORK_TYPE:', process.env.REACT_APP_NETWORK_TYPE);

// Simulate the token search logic
const mockTokenList = [
  {
    address: '0x00000000000000000000000000000000006c5177',
    symbol: 'VSTA',
    name: 'Vista Token',
    hederaId: '0.0.7098743',
    type: 'HTS'
  },
  {
    address: '0x00000000000000000000000000000000004340cb',
    symbol: 'WHBAR', 
    name: 'Wrapped HBAR',
    hederaId: '0.0.4340',
    type: 'ERC20'
  }
];

console.log('Mock token list:', mockTokenList);

// Test search logic
const searchTerm = '0x00000000000000000000000000000000006c5177';
const foundTokens = mockTokenList.filter(token => 
  token.address.toLowerCase() === searchTerm.toLowerCase() ||
  token.symbol.toLowerCase().includes(searchTerm.toLowerCase()) ||
  token.name.toLowerCase().includes(searchTerm.toLowerCase())
);

console.log('Search results for VSTA address:', foundTokens);

// Test WHBAR filtering
const whbarAddress = process.env.REACT_APP_WHBAR_ADDRESS || '0x00000000000000000000000000000000004340cb';
const filteredTokens = mockTokenList.filter(token => token.address !== whbarAddress);
console.log('Tokens after WHBAR filter:', filteredTokens);
