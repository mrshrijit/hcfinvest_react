import fetch from 'node-fetch';

async function testFetch() {
  const url = `http://localhost:5002/api/earnings/summary`;
  console.log(`Fetching from: ${url}`);
  try {
    const res = await fetch(url);
    console.log('Response status:', res.status);
    const data = await res.json();
    console.log('Response data:', JSON.stringify(data, null, 2));
  } catch (error) {
    console.error('Fetch error:', error);
  }
}

testFetch();
