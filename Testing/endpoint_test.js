async function testEndpoint() {
  try {
    const url = 'http://localhost:5002/api/prices/XAUUSD';
    console.log('Fetching:', url);
    const response = await fetch(url);
    console.log('Status:', response.status);
    const data = await response.json();
    console.log('Response body:', JSON.stringify(data, null, 2));

    const eurusdUrl = 'http://localhost:5002/api/prices/EURUSD';
    console.log('Fetching:', eurusdUrl);
    const eurRes = await fetch(eurusdUrl);
    console.log('EURUSD Status:', eurRes.status);
    const eurData = await eurRes.json();
    console.log('EURUSD Response body:', JSON.stringify(eurData, null, 2));
  } catch (error) {
    console.error('Error hitting endpoint:', error);
  }
}

testEndpoint();
