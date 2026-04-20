const mongoose = require('mongoose');
const csv = require('csv-parser');
const fs = require('fs');
const path = require('path');
const User = require('../models/User');
require('dotenv').config();

const importIndianUsers = async () => {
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

    const results = [];

    // Read CSV file
    fs.createReadStream(path.join(__dirname, '../data/indian_users.csv'))
      .pipe(csv())
      .on('data', (data) => results.push(data))
      .on('end', async () => {
        console.log('CSV file successfully processed');

        for (const row of results) {
          try {
            // Map CSV fields to User model
            const userData = {
              name: row.name,
              email: row.email,
              password: 'password123', // Default password
              role: row.role.toLowerCase(),
              phone: row.phone,
              department: row.department || 'Field Operations',
              expertise: row.specialization
                ? row.specialization.split(',').map((s) => s.trim())
                : [],
              preferences: {
                language: row.language_preference
                  ? row.language_preference.split(',')[0].trim().toLowerCase()
                  : 'en',
              },
            };

            // Check if user already exists
            const existingUser = await User.findOne({ email: userData.email });
            if (existingUser) {
              console.log(`User ${userData.email} already exists, skipping`);
              continue;
            }

            // Create new user
            const user = new User(userData);
            await user.save();
            console.log(`User ${userData.name} imported successfully`);
          } catch (error) {
            console.error(`Error importing user ${row.name}:`, error.message);
          }
        }

        console.log('Import completed');
        process.exit(0);
      });
  } catch (error) {
    console.error('Error connecting to MongoDB:', error);
    process.exit(1);
  }
};

importIndianUsers();
