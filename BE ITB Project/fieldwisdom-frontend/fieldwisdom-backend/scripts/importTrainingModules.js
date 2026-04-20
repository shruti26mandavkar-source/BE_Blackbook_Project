const mongoose = require('mongoose');
const fs = require('fs');
const path = require('path');
require('dotenv').config();

// Import the TrainingModule model
const TrainingModule = require('../models/TrainingModule');
const User = require('../models/User');

async function importTrainingModules() {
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

    // Read the CSV file
    const csvPath = path.join(__dirname, '../data/training_modules.csv');
    const csvData = fs.readFileSync(csvPath, 'utf8');

    // Parse CSV data
    const lines = csvData.split('\n').filter((line) => line.trim());
    const headers = lines[0].split(',').map((h) => h.trim());

    console.log('Headers:', headers);

    // Find a default user to assign as createdBy (you might want to change this)
    const defaultUser = await User.findOne();
    if (!defaultUser) {
      console.error('No users found in database. Please import users first.');
      process.exit(1);
    }

    // Process each line
    for (let i = 1; i < lines.length; i++) {
      const line = lines[i];
      // Handle quoted fields properly
      const values = [];
      let current = '';
      let inQuotes = false;

      for (let j = 0; j < line.length; j++) {
        const char = line[j];
        if (char === '"') {
          inQuotes = !inQuotes;
        } else if (char === ',' && !inQuotes) {
          values.push(current.trim());
          current = '';
        } else {
          current += char;
        }
      }
      values.push(current.trim());

      const row = {};
      headers.forEach((header, index) => {
        row[header] = values[index] || '';
      });

      console.log('Processing row:', row);

      // Map CSV fields to TrainingModule schema
      const trainingModule = {
        moduleId: row.module_id,
        title: row.title,
        description: row.description,
        skillLevel: row.skill_level,
        estimatedDurationMinutes: parseInt(row.estimated_duration_minutes),
        contentType: row.content_type,
        prerequisites: row.prerequisites
          ? row.prerequisites.split(',').map((p) => p.trim())
          : [],
        isCertificationMandatory: row.is_certification_mandatory === 'true',
        createdBy: defaultUser._id,
      };

      // Check if training module already exists
      const existingModule = await TrainingModule.findOne({
        moduleId: trainingModule.moduleId,
      });
      if (existingModule) {
        console.log(
          `Training module "${trainingModule.moduleId}" already exists, skipping...`
        );
        continue;
      }

      // Create new training module
      const newModule = new TrainingModule(trainingModule);
      await newModule.save();

      console.log(`Imported training module: ${trainingModule.moduleId}`);
    }

    console.log('Training modules import completed successfully');
  } catch (error) {
    console.error('Error importing training modules:', error);
  } finally {
    await mongoose.connection.close();
    console.log('Database connection closed');
  }
}

// Run the import
importTrainingModules();
