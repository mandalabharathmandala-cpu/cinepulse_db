const http = require('http');

function testAPI(endpoint, description) {
  return new Promise((resolve) => {
    console.log(`\n🔄 ${description}...`);
    
    const options = {
      hostname: 'localhost',
      port: 5000,
      path: `/api${endpoint}`,
      method: 'GET',
    };

    const req = http.request(options, (res) => {
      let data = '';
      res.on('data', (chunk) => { data += chunk; });
      res.on('end', () => {
        try {
          const json = JSON.parse(data);
          if (json.success && Array.isArray(json.data)) {
            console.log(`✅ ${description}: ${json.data.length} items`);
            json.data.slice(0, 3).forEach((item, i) => {
              console.log(`   ${i + 1}. ${item.title || item.name || item.city}`);
            });
            if (json.data.length > 3) {
              console.log(`   ... and ${json.data.length - 3} more`);
            }
          } else {
            console.log(`⚠️  Response:`, json);
          }
        } catch (e) {
          console.log(`❌ Error parsing response`);
        }
        resolve();
      });
    });

    req.on('error', (err) => {
      console.log(`❌ Error: ${err.message}`);
      resolve();
    });

    req.end();
  });
}

async function runTests() {
  console.log('🎬 CinePulse API Testing\n');
  console.log('═'.repeat(50));
  
  await testAPI('/movies', 'Fetching All Movies');
  await testAPI('/movies/upcoming/all', 'Coming Soon Movies');
  await testAPI('/health', 'API Health Check');
  
  console.log('\n' + '═'.repeat(50));
  console.log('✅ API tests complete!');
  console.log('\n💡 If all APIs return data, all movies should display on the page.');
  process.exit(0);
}

runTests();
