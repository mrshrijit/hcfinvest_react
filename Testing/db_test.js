import mongoose from '../backend/node_modules/mongoose/index.js';
import path from 'path';
import dotenv from '../backend/node_modules/dotenv/lib/main.js';
import Candle from '../backend/models/Candle.js';

dotenv.config({ path: path.resolve(process.cwd(), 'backend/.env') });

async function run() {
  try {
    const mongoUri = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/hcfinvest';
    console.log('Connecting to:', mongoUri);
    await mongoose.connect(mongoUri);
    console.log('Connected to MongoDB.');

    const totalCandles = await Candle.countDocuments();
    console.log('Total Candle count in DB:', totalCandles);

    const symbols = await Candle.distinct('symbol');
    console.log('Distinct symbols in Candle collection:', symbols);

    for (const sym of symbols) {
      const count = await Candle.countDocuments({ symbol: sym });
      const latest = await Candle.findOne({ symbol: sym }).sort({ time: -1 }).lean();
      console.log(`Symbol ${sym} has ${count} candles. Latest time:`, latest ? latest.time : 'none', 'close:', latest ? latest.close : 'none');
    }

  } catch (error) {
    console.error('Error running test:', error);
  } finally {
    await mongoose.disconnect();
    console.log('Disconnected.');
  }
}

run();
