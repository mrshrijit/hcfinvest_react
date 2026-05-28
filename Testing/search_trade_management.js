import fs from 'fs';
import path from 'path';

const filePath = path.resolve('frontend/src/pages/AdminTradeManagement.jsx');
const content = fs.readFileSync(filePath, 'utf-8');
const lines = content.split('\n');

console.log('--- Searching for "confirm" ---');
lines.forEach((line, index) => {
  if (line.toLowerCase().includes('confirm') || line.toLowerCase().includes('delete')) {
    console.log(`${index + 1}: ${line.trim()}`);
  }
});
