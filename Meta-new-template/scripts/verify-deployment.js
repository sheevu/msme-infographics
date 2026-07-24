import https from 'node:https';

const baseUrl = 'https://bharat-growth-times.sheevum-goel.workers.dev';

const routesToTest = [
  '/',
  '/lucknow-business-plan-template/',
  '/sudarshan-ai-labs-brand/',
  '/sudarshan-master-full-combined-site/',
  '/claude-infographics/',
  '/vyapaarflow-ai-dashboard/',
  '/sheevum-goel-sudarshan-ai/',
  '/vyapaarflow-ai-infographic/',
  '/services/',
  '/services/individual/ai-chatbot-assistant/',
  '/services/individual/bio-link-gmb-verified/',
  '/services/individual/business-growth-consultation/',
  '/services/tech-packs/swaraj-tech-pack/',
  '/pricing-plans-widget/',
  '/video-section/'
];

console.log('--- Starting Cloudflare Deployment Full Re-Scan ---');

async function testRoute(route) {
  return new Promise((resolve) => {
    const url = baseUrl + route;
    https.get(url, (res) => {
      let data = '';
      res.on('data', chunk => data += chunk);
      res.on('end', () => {
        const hasPopup = data.includes('sal-popup-backdrop');
        console.log(`[${res.statusCode} ${res.statusMessage}] ${route} | Size: ${data.length} bytes | 10s Popup Included: ${hasPopup}`);
        resolve({ route, status: res.statusCode, hasPopup });
      });
    }).on('error', (err) => {
      console.error(`[Error] ${route}: ${err.message}`);
      resolve({ route, status: 500, error: err.message });
    });
  });
}

async function runScan() {
  const results = [];
  for (const route of routesToTest) {
    const res = await testRoute(route);
    results.push(res);
  }
  const passed = results.filter(r => r.status === 200 && r.hasPopup).length;
  console.log(`\n==================================================`);
  console.log(`--- Deployment Scan Complete: ${passed}/${results.length} Routes Verified (200 OK + 10s Popup Modal) ---`);
  console.log(`==================================================\n`);
}

runScan();
