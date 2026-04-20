const mongoose = require('mongoose');
const User = require('../models/User');
require('dotenv').config();

const resetUsers = async () => {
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

    // Delete existing test users
    console.log('\n🗑️  Deleting existing test users...');
    await User.deleteMany({
      email: {
        $in: [
          'client@fieldwisdom.com',
          'junior@fieldwisdom.com',
          'expert@fieldwisdom.com',
          'admin@fieldwisdom.com'
        ]
      }
    });
    console.log('✅ Deleted existing users');

    // Create new test users
    const testUsers = [
      {
        name: 'Client User',
        email: 'client@fieldwisdom.com',
        password: 'password123',
        role: 'client',
        phone: '+91 98765 43210',
        department: 'Home Services',
        location: 'Mumbai, India',
        expertise: ['Electrical', 'Plumbing'],
      },
      {
        name: 'Junior Technician',
        email: 'junior@fieldwisdom.com',
        password: 'password123',
        role: 'junior_technician',
        phone: '+91 87654 32109',
        department: 'Field Operations',
        location: 'Delhi, India',
        expertise: ['Mechanical', 'HVAC'],
      },
      {
        name: 'Experienced Technician',
        email: 'expert@fieldwisdom.com',
        password: 'password123',
        role: 'technician_expert',
        phone: '+91 76543 21098',
        department: 'Technical Support',
        location: 'Bangalore, India',
        expertise: ['Electrical', 'Control Systems', 'Transformers', 'Switchgear'],
      },
      {
        name: 'Admin User',
        email: 'admin@fieldwisdom.com',
        password: 'password123',
        role: 'admin',
        phone: '+91 65432 10987',
        department: 'Management',
        location: 'Hyderabad, India',
        expertise: ['Electrical', 'Safety', 'Metering'],
      },
    ];

    console.log('\n👤 Creating new test users...\n');

    for (const userData of testUsers) {
      try {
        const user = new User(userData);
        await user.save();
        console.log(`✅ Created: ${userData.email} (${userData.role})`);
      } catch (error) {
        console.error(`❌ Error creating ${userData.email}:`, error.message);
      }
    }

    console.log('\n✨ Users created successfully!\n');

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
    console.error('❌ Error:', error);
    process.exit(1);
  }
};

resetUsers();
