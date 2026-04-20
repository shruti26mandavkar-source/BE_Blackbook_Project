const mongoose = require('mongoose');
const User = require('../models/User');
require('dotenv').config();

const seedTestUsers = async () => {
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

    // Test users with different roles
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

    console.log('\n📝 Seeding test users...\n');

    for (const userData of testUsers) {
      try {
        // Check if user already exists
        const existingUser = await User.findOne({ email: userData.email });
        
        if (existingUser) {
          console.log(`⏭️  User ${userData.email} (${userData.role}) already exists, updating...`);
          // Update the user to ensure password is correctly hashed
          existingUser.name = userData.name;
          existingUser.password = userData.password;
          existingUser.phone = userData.phone;
          existingUser.department = userData.department;
          existingUser.location = userData.location;
          existingUser.expertise = userData.expertise;
          await existingUser.save();
        } else {
          // Create new user
          const user = new User(userData);
          await user.save();
          console.log(`✅ Created ${userData.role.toUpperCase()}: ${userData.email}`);
        }
      } catch (error) {
        console.error(`❌ Error with user ${userData.email}:`, error.message);
      }
    }

    console.log('\n✨ Test users seeded successfully!\n');
    console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
    console.log('📋 Login Credentials:');
    console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
    console.log('\n1️⃣  CLIENT USER');
    console.log('   Email: client@fieldwisdom.com');
    console.log('   Password: password123');
    console.log('   Role: Client');
    console.log('   Expertise: Electrical, Plumbing');
    console.log('   Access: Dashboard, Home Services, Feedback, Profile\n');

    console.log('2️⃣  JUNIOR TECHNICIAN');
    console.log('   Email: junior@fieldwisdom.com');
    console.log('   Password: password123');
    console.log('   Role: Junior Technician');
    console.log('   Expertise: Mechanical, HVAC');
    console.log('   Access: Dashboard, Raise Issue, Service Tracking, Chat, Profile\n');

    console.log('3️⃣  EXPERIENCED TECHNICIAN');
    console.log('   Email: expert@fieldwisdom.com');
    console.log('   Password: password123');
    console.log('   Role: Technician (Expert)');
    console.log('   Expertise: Electrical, Control Systems, Transformers, Switchgear');
    console.log('   Access: Dashboard, Knowledge Contribution, Knowledge Search, Analytics, Chat, Profile\n');

    console.log('4️⃣  ADMIN USER');
    console.log('   Email: admin@fieldwisdom.com');
    console.log('   Password: password123');
    console.log('   Role: Admin');
    console.log('   Expertise: Electrical, Safety, Metering');
    console.log('   Access: All features + Admin capabilities\n');
    console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n');

    process.exit(0);
  } catch (error) {
    console.error('❌ Error seeding test users:', error);
    process.exit(1);
  }
};

seedTestUsers();
