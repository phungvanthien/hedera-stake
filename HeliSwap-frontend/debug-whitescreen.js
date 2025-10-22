// Script debug lỗi trắng trang
console.log('🔍 Debugging HeliSwap Frontend...');

// Check environment variables
const requiredEnvVars = [
  'REACT_APP_ROUTER_ADDRESS',
  'REACT_APP_WHBAR_ADDRESS', 
  'REACT_APP_GRAPHQL_URI',
  'REACT_APP_NETWORK_TYPE'
];

requiredEnvVars.forEach(envVar => {
  const value = process.env[envVar];
  console.log(`${envVar}: ${value ? '✅ Set' : '❌ Missing'}`);
});

console.log('\n📋 Frontend Configuration:');
console.log('- VSTA Token:', process.env.REACT_APP_VSTA_TOKEN_ADDRESS);
console.log('- Router:', process.env.REACT_APP_ROUTER_ADDRESS);
console.log('- WHBAR:', process.env.REACT_APP_WHBAR_ADDRESS);
console.log('- Network:', process.env.REACT_APP_NETWORK_TYPE);
