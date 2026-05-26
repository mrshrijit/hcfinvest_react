import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';
import dotenv from 'dotenv';
import Admin from '../models/Admin.js';
import AdminWallet from '../models/AdminWallet.js';

dotenv.config();

async function resetAdmins() {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('Connected to MongoDB');

    const hashedPassword = await bcrypt.hash('password123', 10);

    // 1. Check/Reset admin@example.com
    let adminExample = await Admin.findOne({ email: 'admin@example.com' });
    if (adminExample) {
      adminExample.password = hashedPassword;
      adminExample.role = 'SUPER_ADMIN';
      adminExample.status = 'ACTIVE';
      await adminExample.save();
      console.log('✔ Password reset to "password123" for admin@example.com');
    } else {
      adminExample = new Admin({
        email: 'admin@example.com',
        password: hashedPassword,
        firstName: 'Root',
        lastName: 'Admin',
        role: 'SUPER_ADMIN',
        urlSlug: 'super-admin-example',
        brandName: 'HC Finvest Example',
        status: 'ACTIVE',
        permissions: { canManageUsers: true }
      });
      await adminExample.save();
      console.log('✔ Created admin@example.com with password "password123"');
    }

    // 2. Check/Reset admin@hcfinvest.com
    let adminHc = await Admin.findOne({ email: 'admin@hcfinvest.com' });
    if (adminHc) {
      adminHc.password = hashedPassword;
      adminHc.role = 'SUPER_ADMIN';
      adminHc.status = 'ACTIVE';
      await adminHc.save();
      console.log('✔ Password reset to "password123" for admin@hcfinvest.com');
    } else {
      adminHc = new Admin({
        email: 'admin@hcfinvest.com',
        password: hashedPassword,
        firstName: 'Root',
        lastName: 'Admin',
        role: 'SUPER_ADMIN',
        urlSlug: 'super-admin',
        brandName: 'HC Finvest Local',
        status: 'ACTIVE',
        permissions: {
          canManageUsers: true,
          canCreateUsers: true,
          canDeleteUsers: true,
          canViewUsers: true,
          canManageTrades: true,
          canCloseTrades: true,
          canModifyTrades: true,
          canManageAccounts: true,
          canCreateAccounts: true,
          canDeleteAccounts: true,
          canModifyLeverage: true,
          canManageDeposits: true,
          canApproveDeposits: true,
          canManageWithdrawals: true,
          canApproveWithdrawals: true,
          canManageKYC: true,
          canApproveKYC: true,
          canManageIB: true,
          canApproveIB: true,
          canManageCopyTrading: true,
          canApproveMasters: true,
          canManageSymbols: true,
          canManageGroups: true,
          canManageSettings: true,
          canManageTheme: true,
          canViewReports: true,
          canExportReports: true,
          canManageAdmins: true,
          canFundAdmins: true
        }
      });
      await adminHc.save();
      console.log('✔ Created admin@hcfinvest.com with password "password123"');

      // Create wallet for super admin
      let wallet = await AdminWallet.findOne({ adminId: adminHc._id });
      if (!wallet) {
        wallet = new AdminWallet({
          adminId: adminHc._id,
          balance: 999999
        });
        await wallet.save();
        console.log('✔ Super Admin wallet created for admin@hcfinvest.com');
      }
    }

    console.log('\nAll done! Credentials are now ready.');
    process.exit(0);
  } catch (error) {
    console.error('Error resetting admins:', error);
    process.exit(1);
  }
}

resetAdmins();
