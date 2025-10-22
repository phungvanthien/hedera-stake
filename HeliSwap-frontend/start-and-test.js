// Start frontend and test VSTA/WHBAR liquidity
const { spawn, exec } = require('child_process');
const fs = require('fs');
const path = require('path');

console.log('🚀 Starting frontend and testing VSTA/WHBAR liquidity...');
console.log('');

// Check if we're in the right directory
if (!fs.existsSync('package.json')) {
  console.log('❌ Error: Not in HeliSwap-frontend directory');
  console.log('   Please run: cd HeliSwap-frontend');
  process.exit(1);
}

// Check if .env exists and has correct values
if (fs.existsSync('.env')) {
  const envContent = fs.readFileSync('.env', 'utf8');
  console.log('📋 Current .env configuration:');
  
  const lines = envContent.split('\n');
  lines.forEach(line => {
    if (line.includes('ROUTER') || line.includes('VSTA') || line.includes('WHBAR')) {
      console.log(`   ${line}`);
    }
  });
  console.log('');
} else {
  console.log('❌ Error: .env file not found');
  process.exit(1);
}

// Check if testnet.tokenlist.json has VSTA token
if (fs.existsSync('src/token-list/testnet.tokenlist.json')) {
  const tokenList = JSON.parse(fs.readFileSync('src/token-list/testnet.tokenlist.json', 'utf8'));
  const vstaToken = tokenList.tokens.find(token => token.symbol === 'VSTA');
  
  if (vstaToken) {
    console.log('✅ VSTA token found in token list:');
    console.log(`   Address: ${vstaToken.address}`);
    console.log(`   Symbol: ${vstaToken.symbol}`);
    console.log(`   Decimals: ${vstaToken.decimals}`);
  } else {
    console.log('❌ VSTA token not found in token list');
  }
  console.log('');
}

// Kill any existing React processes
console.log('🔧 Killing existing React processes...');
exec('pkill -f "react-scripts"', (error) => {
  if (error) {
    console.log('   No existing processes found');
  } else {
    console.log('   Existing processes killed');
  }
});

// Wait a moment then start frontend
setTimeout(() => {
  console.log('🚀 Starting frontend with HTTP...');
  console.log('');
  
  const frontend = spawn('yarn', ['start:http'], {
    stdio: 'inherit',
    shell: true
  });

  frontend.on('error', (error) => {
    console.error('❌ Error starting frontend:', error);
  });

  frontend.on('close', (code) => {
    console.log(`Frontend process exited with code ${code}`);
  });

  // Give frontend time to start
  setTimeout(() => {
    console.log('');
    console.log('🎯 Frontend should be running at: http://localhost:3000');
    console.log('');
    console.log('📋 TESTING INSTRUCTIONS:');
    console.log('  1. Open browser: http://localhost:3000');
    console.log('  2. Go to: Create Pool page');
    console.log('  3. Select VSTA token (0.0.7098743)');
    console.log('  4. Select WHBAR token (0x00000000000000000000000000000000004340cb)');
    console.log('  5. Enter amounts (minimum 0.001 each)');
    console.log('  6. Try adding liquidity');
    console.log('');
    console.log('🔍 EXPECTED BEHAVIOR:');
    console.log('  • If VSTA-Router association is complete: Should work');
    console.log('  • If VSTA-Router association is missing: "[object Object]" error');
    console.log('');
    console.log('🛠️ IF YOU GET "[object Object]" ERROR:');
    console.log('  • VSTA token needs to be associated with Router contract');
    console.log('  • Router Account ID: 0.0.7098748');
    console.log('  • VSTA Token ID: 0.0.7098743');
    console.log('  • Use HashPack wallet or HashScan to associate');
    console.log('');
    console.log('📖 Manual Association Guide:');
    console.log('  • HashPack: Find VSTA token → Associate → 0.0.7098748');
    console.log('  • HashScan: https://hashscan.io/testnet/account/0.0.7098748');
    console.log('');
    console.log('✅ Once association is complete, liquidity operations will work!');
  }, 10000); // Wait 10 seconds

}, 2000); // Wait 2 seconds before starting
