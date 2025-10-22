// Script để verify integration với VSTA token và contracts
const fs = require('fs');

console.log('🔍 Verifying HeliSwap Frontend Integration...\n');

// Kiểm tra .env file
if (!fs.existsSync('.env')) {
    console.log('❌ .env file not found!');
    process.exit(1);
}

const envContent = fs.readFileSync('.env', 'utf8');
const expectedAddresses = {
    'VSTA_TOKEN': '0x00000000000000000000000000000000006c5177',
    'ROUTER': '0x00000000000000000000000000000000006c516c',
    'WHBAR': '0x00000000000000000000000000000000004340cb'
};

console.log('📋 Environment Variables:');
Object.entries(expectedAddresses).forEach(([key, expected]) => {
    const envKey = `REACT_APP_${key === 'VSTA_TOKEN' ? 'VSTA_TOKEN_ADDRESS' : key + '_ADDRESS'}`;
    const regex = new RegExp(`${envKey}=(.+)`);
    const match = envContent.match(regex);
    
    if (match && match[1].trim() === expected) {
        console.log(`✅ ${key}: ${match[1].trim()}`);
    } else {
        console.log(`❌ ${key}: ${match ? match[1].trim() : 'NOT FOUND'} (expected: ${expected})`);
    }
});

// Kiểm tra token list
if (fs.existsSync('src/token-list/testnet.tokenlist.json')) {
    const tokenList = JSON.parse(fs.readFileSync('src/token-list/testnet.tokenlist.json', 'utf8'));
    const vstaToken = tokenList.tokens.find(token => token.symbol === 'VSTA');
    
    if (vstaToken && vstaToken.address === expectedAddresses.VSTA_TOKEN) {
        console.log(`✅ VSTA Token in list: ${vstaToken.symbol} (${vstaToken.address})`);
    } else {
        console.log(`❌ VSTA Token not found in token list or wrong address`);
    }
} else {
    console.log('❌ Token list file not found!');
}

// Kiểm tra SSL certificates
if (fs.existsSync('.cert/cert.pem') && fs.existsSync('.cert/key.pem')) {
    console.log('✅ SSL certificates found');
} else {
    console.log('❌ SSL certificates missing');
}

// Kiểm tra node_modules
if (fs.existsSync('node_modules')) {
    console.log('✅ Dependencies installed');
} else {
    console.log('❌ Dependencies not installed');
}

console.log('\n🚀 Ready to start frontend with VSTA integration!');
console.log('   Run: yarn start or ./start-frontend.sh');
