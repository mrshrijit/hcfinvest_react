import mongoose from '../backend/node_modules/mongoose/index.js';
import path from 'path';
import dotenv from '../backend/node_modules/dotenv/lib/main.js';
import storageService from '../backend/services/storageService.js';

dotenv.config({ path: path.resolve(process.cwd(), 'backend/.env') });

async function run() {
  try {
    const mongoUri = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/hcfinvest';
    console.log('Connecting to:', mongoUri);
    await mongoose.connect(mongoUri);
    console.log('Connected to MongoDB.');

    const quote = await storageService.getLatestCloseQuote('XAUUSD', '1m');
    console.log('Latest quote for XAUUSD:', quote);

    const eurQuote = await storageService.getLatestCloseQuote('EURUSD', '1m');
    console.log('Latest quote for EURUSD:', eurQuote);

  } catch (error) {
    console.error('Error running test:', error);
  } finally {
    await mongoose.disconnect();
    console.log('Disconnected.');
  }
}

run();
