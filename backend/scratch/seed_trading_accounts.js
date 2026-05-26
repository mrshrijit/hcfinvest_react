import mongoose from 'mongoose';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';

// Direct model imports to register them with mongoose
import AccountType from '../models/AccountType.js';
import TradingAccount from '../models/TradingAccount.js';
import User from '../models/User.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

dotenv.config({ path: path.join(__dirname, '../.env') });

const MONGODB_URI = process.env.MONGODB_URI;

async function run() {
  await mongoose.connect(MONGODB_URI);
  console.log('Connected to MongoDB');

  // 1. Find or create AccountTypes
  let liveType = await AccountType.findOne({ name: 'Standard Live' });
  if (!liveType) {
    liveType = new AccountType({
      name: 'Standard Live',
      description: 'Standard institutional live account',
      minDeposit: 100,
      leverage: '1:100',
      exposureLimit: 50000,
      minSpread: 0.1,
      commission: 7,
      isActive: true,
      isDemo: false
    });
    await liveType.save();
    console.log('Created Standard Live AccountType:', liveType._id);
  } else {
    console.log('Standard Live AccountType already exists:', liveType._id);
  }

  let demoType = await AccountType.findOne({ name: 'Standard Demo' });
  if (!demoType) {
    demoType = new AccountType({
      name: 'Standard Demo',
      description: 'Demo practice account with virtual funds',
      minDeposit: 0,
      leverage: '1:100',
      exposureLimit: 50000,
      minSpread: 0.1,
      commission: 7,
      isActive: true,
      isDemo: true,
      demoBalance: 10000
    });
    await demoType.save();
    console.log('Created Standard Demo AccountType:', demoType._id);
  } else {
    console.log('Standard Demo AccountType already exists:', demoType._id);
  }

  // 2. Find test user
  const user = await User.findOne({ email: 'user@example.com' });
  if (!user) {
    console.error('Test user user@example.com not found. Cannot seed trading accounts.');
    await mongoose.disconnect();
    return;
  }
  console.log('Found Test User:', user.firstName, user.lastName, 'with ID:', user._id);

  // 3. Create Live TradingAccount if not exists
  let liveAccount = await TradingAccount.findOne({ userId: user._id, isDemo: false });
  if (!liveAccount) {
    const accountId = await TradingAccount.generateAccountId();
    liveAccount = new TradingAccount({
      userId: user._id,
      accountTypeId: liveType._id,
      accountId,
      pin: '1234',
      balance: 5000,
      credit: 0,
      leverage: '1:100',
      exposureLimit: 50000,
      isDemo: false,
      status: 'Active'
    });
    await liveAccount.save();
    console.log('Created Live TradingAccount:', liveAccount.accountId, 'with balance:', liveAccount.balance);
  } else {
    console.log('Live TradingAccount already exists:', liveAccount.accountId);
  }

  // 4. Create Demo TradingAccount if not exists
  let demoAccount = await TradingAccount.findOne({ userId: user._id, isDemo: true });
  if (!demoAccount) {
    const accountId = await TradingAccount.generateAccountId();
    demoAccount = new TradingAccount({
      userId: user._id,
      accountTypeId: demoType._id,
      accountId,
      pin: '1234',
      balance: 10000,
      credit: 10000,
      leverage: '1:100',
      exposureLimit: 50000,
      isDemo: true,
      status: 'Active'
    });
    await demoAccount.save();
    console.log('Created Demo TradingAccount:', demoAccount.accountId, 'with balance:', demoAccount.balance);
  } else {
    console.log('Demo TradingAccount already exists:', demoAccount.accountId);
  }

  console.log('Seeding completed successfully!');
  await mongoose.disconnect();
}

run().catch(console.error);
