const mongoose = require('mongoose');
const fs = require('fs');
const path = require('path');
require('dotenv').config();

// Import the TrainingScenario model
const TrainingScenario = require('../models/TrainingScenario');

async function importSimulations() {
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
    const csvPath = path.join(__dirname, '../data/simulations.csv');
    const csvData = fs.readFileSync(csvPath, 'utf8');

    // Parse CSV data
    const lines = csvData.split('\n').filter((line) => line.trim());
    const headers = lines[0].split(',').map((h) => h.trim());

    console.log('Headers:', headers);

    // Find a default user to assign as createdBy (you might want to change this)
    const User = require('../models/User');
    const defaultUser = await User.findOne();
    if (!defaultUser) {
      console.error('No users found in database. Please import users first.');
      process.exit(1);
    }

    // Process each line
    for (let i = 1; i < lines.length; i++) {
      const values = lines[i]
        .split(',')
        .map((v) => v.trim().replace(/^"|"$/g, '')); // Remove quotes
      const row = {};

      headers.forEach((header, index) => {
        row[header] = values[index];
      });

      console.log('Processing row:', row);

      // Map CSV fields to TrainingScenario schema
      const simulation = {
        title: row.title,
        description: row.description,
        category: 'troubleshooting', // Default category, you can map based on linked_fault_id if needed
        difficulty: 'intermediate',
        estimatedDuration: Math.ceil(
          parseInt(row.target_completion_time_seconds) / 60
        ), // Convert seconds to minutes
        equipmentType: 'General', // You might want to map this based on linked_fault_id
        prerequisites: [],
        learningObjectives: [row.description],
        createdBy: defaultUser._id,
        isActive: true,
        tags: [row.linked_fault_id],
        steps: [], // Empty steps array, can be populated later
      };

      // Check if simulation already exists
      const existingSimulation = await TrainingScenario.findOne({
        title: simulation.title,
      });
      if (existingSimulation) {
        console.log(
          `Simulation "${simulation.title}" already exists, skipping...`
        );
        continue;
      }

      // Create new simulation
      const newSimulation = new TrainingScenario(simulation);
      await newSimulation.save();

      console.log(`Imported simulation: ${simulation.title}`);
    }

    console.log('Simulations import completed successfully');
  } catch (error) {
    console.error('Error importing simulations:', error);
  } finally {
    await mongoose.connection.close();
    console.log('Database connection closed');
  }
}

// Run the import
importSimulations();
