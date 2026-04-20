const mongoose = require('mongoose');
const User = require('./models/User');
require('dotenv').config();

const listUsers = async () => {
  try {
    // Connect to MongoDB
    await mongoose.connect(
      process.env.MONGODB_URI || 'mongodb://localhost:27017/fieldwisdom',
      {
        useNewUrlParser: true,
        useUnifiedTopology: true,
      }
    );

    console.log('Connected to MongoDB');

    // Get all users
    const users = await User.find({}).select('name email role phone expertise department');

    console.log('\n=== CREATED USER ACCOUNTS ===\n');
    users.forEach((user, index) => {
      console.log(`${index + 1}. Name: ${user.name}`);
      console.log(`   Email: ${user.email}`);
      console.log(`   Role: ${user.role}`);
      console.log(`   Phone: ${user.phone}`);
      console.log(`   Department: ${user.department || 'N/A'}`);
      console.log(`   Expertise: ${user.expertise?.join(', ') || 'N/A'}`);
      console.log(`   Default Password: password123\n`);
    });

    console.log(`Total users: ${users.length}`);

    process.exit(0);
  } catch (error) {
    console.error('Error:', error);
    process.exit(1);
  }
};

listUsers();
