const mongoose = require('mongoose');
const User = require('../models/User');
const bcrypt = require('bcryptjs');
require('dotenv').config();

const debugLogin = async () => {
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

    const email = 'admin@fieldwisdom.com';
    const password = 'password123';

    // Find user without password
    const userWithoutPassword = await User.findOne({ email });
    console.log('\n👤 User (without password):', userWithoutPassword ? userWithoutPassword.name : 'Not found');

    // Find user with password
    const user = await User.findOne({ email }).select('+password');
    
    if (user) {
      console.log('\n📋 User details:');
      console.log('   Email:', user.email);
      console.log('   Name:', user.name);
      console.log('   Password (first 20 chars):', user.password ? user.password.substring(0, 20) + '...' : 'NULL');
      console.log('   Password length:', user.password ? user.password.length : 0);
      console.log('   Password is hashed:', user.password ? user.password.startsWith('$2') : false);
      
      // Try to match password
      console.log('\n🔐 Password matching:');
      const isMatch = await user.matchPassword(password);
      console.log('   Match result:', isMatch);
      
      // Try direct bcrypt compare
      if (user.password) {
        const directCompare = await bcrypt.compare(password, user.password);
        console.log('   Direct bcrypt.compare:', directCompare);
      }
      
      // Try hashing the password again and comparing
      const salt = await bcrypt.genSalt(10);
      const newHash = await bcrypt.hash(password, salt);
      console.log('\n🆕 New hash (for comparison):');
      console.log('   New hash:', newHash.substring(0, 20) + '...');
      const newCompare = await bcrypt.compare(password, newHash);
      console.log('   New hash match:', newCompare);
      
    } else {
      console.log('\n❌ User not found!');
    }

    process.exit(0);
  } catch (error) {
    console.error('❌ Error:', error);
    process.exit(1);
  }
};

debugLogin();
