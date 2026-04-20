const mongoose = require('mongoose');
const User = require('../models/User');
const bcrypt = require('bcryptjs');
require('dotenv').config();

const fixPasswords = async () => {
  try {
    // Connect to MongoDB
    await mongoose.connect(
      process.env.MONGODB_URI || 'mongodb://localhost:27017/fieldwisdom',
      {
        useNewUrlParser: true,
        useUnifiedTopology: true,
      }
    );

    console.log('✅ Connected to MongoDB');

    // Test users with passwords to reset
    const testUsers = [
      {
        email: 'client@fieldwisdom.com',
        password: 'password123',
      },
      {
        email: 'junior@fieldwisdom.com',
        password: 'password123',
      },
      {
        email: 'expert@fieldwisdom.com',
        password: 'password123',
      },
      {
        email: 'admin@fieldwisdom.com',
        password: 'password123',
      },
    ];

    console.log('\n🔧 Fixing passwords using findOneAndUpdate...\n');

    for (const userData of testUsers) {
      try {
        // Use findOneAndUpdate with runValidators to trigger the pre-save middleware
        const user = await User.findOneAndUpdate(
          { email: userData.email },
          { password: userData.password },
          { 
            new: true,
            runValidators: true
          }
        );
        
        if (user) {
          console.log(`✅ Fixed password for: ${userData.email}`);
        } else {
          console.log(`⏭️  User not found: ${userData.email}`);
        }
      } catch (error) {
        console.error(`❌ Error with user ${userData.email}:`, error.message);
      }
    }

    console.log('\n✨ Passwords fixed successfully!\n');
    
    // Verify by trying to login
    console.log('🔍 Verifying login...\n');
    for (const userData of testUsers) {
      try {
        const user = await User.findOne({ email: userData.email }).select('+password');
        if (user) {
          const isMatch = await user.matchPassword(userData.password);
          console.log(`   ${userData.email}: ${isMatch ? '✅ Login works!' : '❌ Login failed'}`);
        }
      } catch (error) {
        console.error(`❌ Error verifying ${userData.email}:`, error.message);
      }
    }

    process.exit(0);
  } catch (error) {
    console.error('❌ Error fixing passwords:', error);
    process.exit(1);
  }
};

fixPasswords();
