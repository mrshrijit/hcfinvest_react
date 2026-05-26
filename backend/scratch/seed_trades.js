import mongoose from 'mongoose';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';

// Register models
import User from '../models/User.js';
import TradingAccount from '../models/TradingAccount.js';
import Trade from '../models/Trade.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

dotenv.config({ path: path.join(__dirname, '../.env') });

const MONGODB_URI = process.env.MONGODB_URI;

async function run() {
  await mongoose.connect(MONGODB_URI);
  console.log('Connected to MongoDB');

  // Clear any existing trades to prevent stacking clutter on multiple runs
  await Trade.deleteMany({});
  console.log('Cleaned up previous trades');

  // Find user and account
  const user = await User.findOne({ email: 'user@example.com' });
  if (!user) {
    console.error('Test user user@example.com not found');
    await mongoose.disconnect();
    return;
  }

  const liveAccount = await TradingAccount.findOne({ userId: user._id, isDemo: false });
  if (!liveAccount) {
    console.error('Live trading account not found for user');
    await mongoose.disconnect();
    return;
  }

  const now = new Date();

  // Create date helpers
  const getPastDate = (daysAgo, hoursAgo = 0) => {
    const d = new Date(now);
    d.setDate(d.getDate() - daysAgo);
    d.setHours(d.getHours() - hoursAgo);
    return d;
  };

  const tradeData = [
    // Today
    {
      symbol: 'XAUUSD',
      segment: 'Metals',
      side: 'BUY',
      quantity: 1.5,
      openPrice: 2035.50,
      closePrice: 2042.80,
      commission: 15.00,
      swap: -2.50,
      realizedPnl: 1095.00,
      daysAgo: 0,
      hoursAgo: 2,
      status: 'CLOSED'
    },
    {
      symbol: 'EURUSD',
      segment: 'Forex',
      side: 'SELL',
      quantity: 2.0,
      openPrice: 1.08520,
      closePrice: 1.08110,
      commission: 14.00,
      swap: -4.00,
      realizedPnl: 820.00,
      daysAgo: 0,
      hoursAgo: 4,
      status: 'CLOSED'
    },
    // Yesterday (This week)
    {
      symbol: 'GBPUSD',
      segment: 'Forex',
      side: 'BUY',
      quantity: 1.0,
      openPrice: 1.26500,
      closePrice: 1.27120,
      commission: 7.00,
      swap: -2.00,
      realizedPnl: 620.00,
      daysAgo: 1,
      hoursAgo: 6,
      status: 'CLOSED'
    },
    {
      symbol: 'BTCUSD',
      segment: 'Crypto',
      side: 'BUY',
      quantity: 0.5,
      openPrice: 65400.00,
      closePrice: 66800.00,
      commission: 35.00,
      swap: -12.50,
      realizedPnl: 700.00,
      daysAgo: 2,
      hoursAgo: 1,
      status: 'CLOSED'
    },
    // This Month (Past week)
    {
      symbol: 'XAUUSD',
      segment: 'Metals',
      side: 'SELL',
      quantity: 3.0,
      openPrice: 2028.10,
      closePrice: 2015.40,
      commission: 30.00,
      swap: -15.00,
      realizedPnl: 3810.00,
      daysAgo: 5,
      hoursAgo: 8,
      status: 'CLOSED'
    },
    {
      symbol: 'ETHUSD',
      segment: 'Crypto',
      side: 'SELL',
      quantity: 1.5,
      openPrice: 3450.00,
      closePrice: 3380.00,
      commission: 45.00,
      swap: -20.00,
      realizedPnl: 105.00,
      daysAgo: 8,
      hoursAgo: 3,
      status: 'CLOSED'
    },
    {
      symbol: 'EURUSD',
      segment: 'Forex',
      side: 'BUY',
      quantity: 4.0,
      openPrice: 1.08200,
      closePrice: 1.08950,
      commission: 28.00,
      swap: -8.00,
      realizedPnl: 3000.00,
      daysAgo: 12,
      hoursAgo: 12,
      status: 'CLOSED'
    },
    // Earlier this Year
    {
      symbol: 'GBPUSD',
      segment: 'Forex',
      side: 'SELL',
      quantity: 5.0,
      openPrice: 1.27400,
      closePrice: 1.26100,
      commission: 35.00,
      swap: -18.00,
      realizedPnl: 6500.00,
      daysAgo: 45,
      hoursAgo: 5,
      status: 'CLOSED'
    },
    {
      symbol: 'BTCUSD',
      segment: 'Crypto',
      side: 'BUY',
      quantity: 2.0,
      openPrice: 62100.00,
      closePrice: 64900.00,
      commission: 140.00,
      swap: -45.00,
      realizedPnl: 5600.00,
      daysAgo: 60,
      hoursAgo: 2,
      status: 'CLOSED'
    },
    // Open positions (still generate commissions and floating stats)
    {
      symbol: 'XAUUSD',
      segment: 'Metals',
      side: 'BUY',
      quantity: 2.0,
      openPrice: 2040.00,
      commission: 20.00,
      swap: -5.00,
      daysAgo: 0,
      hoursAgo: 1,
      status: 'OPEN'
    }
  ];

  console.log(`Seeding ${tradeData.length} trades...`);

  for (const t of tradeData) {
    const tradeId = await Trade.generateTradeId();
    const tradeDate = getPastDate(t.daysAgo, t.hoursAgo);

    const newTrade = new Trade({
      userId: user._id,
      tradingAccountId: liveAccount._id,
      accountType: 'TradingAccount',
      isChallengeAccount: false,
      tradeId,
      symbol: t.symbol,
      segment: t.segment,
      side: t.side,
      orderType: 'MARKET',
      quantity: t.quantity,
      openPrice: t.openPrice,
      closePrice: t.closePrice || null,
      currentPrice: t.closePrice || t.openPrice,
      marginUsed: 50,
      leverage: 100,
      contractSize: t.symbol === 'XAUUSD' ? 100 : (t.symbol === 'BTCUSD' || t.symbol === 'ETHUSD' ? 1 : 100000),
      commission: t.commission,
      swap: t.swap,
      realizedPnl: t.realizedPnl || null,
      status: t.status,
      openedAt: tradeDate,
      closedAt: t.status === 'CLOSED' ? tradeDate : null
    });

    await newTrade.save();
    console.log(`- Seeded ${t.symbol} Trade: ${newTrade.tradeId} (Status: ${newTrade.status}, Date: ${tradeDate.toISOString()})`);
  }

  console.log('Trades seeding completed successfully!');
  await mongoose.disconnect();
}

run().catch(console.error);
