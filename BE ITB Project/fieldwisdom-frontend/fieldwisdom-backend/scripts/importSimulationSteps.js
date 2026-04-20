const mongoose = require('mongoose');
const fs = require('fs');
const path = require('path');
require('dotenv').config();

// Import the TrainingScenario model
const TrainingScenario = require('../models/TrainingScenario');

async function importSimulationSteps() {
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
    const csvPath = path.join(__dirname, '../data/simulation_steps.csv');
    const csvData = fs.readFileSync(csvPath, 'utf8');

    // Parse CSV data
    const lines = csvData.split('\n').filter((line) => line.trim());
    const headers = lines[0].split(',').map((h) => h.trim());

    console.log('Headers:', headers);

    // Group steps by simulation_id
    const stepsBySimulation = {};

    for (let i = 1; i < lines.length; i++) {
      const values = lines[i]
        .split(',')
        .map((v) => v.trim().replace(/^"|"$/g, '')); // Remove quotes
      const row = {};

      headers.forEach((header, index) => {
        row[header] = values[index];
      });

      const simulationId = row.simulation_id;
      if (!stepsBySimulation[simulationId]) {
        stepsBySimulation[simulationId] = [];
      }

      stepsBySimulation[simulationId].push({
        question: row.instruction,
        options: [row.correct_feedback, row.incorrect_feedback], // For now, using feedback as options
        correctAnswer: 0, // Assuming correct feedback is first option
        explanation: row.correct_feedback,
      });
    }

    console.log('Steps grouped by simulation:', Object.keys(stepsBySimulation));

    // Update each simulation with its steps
    for (const [simulationId, steps] of Object.entries(stepsBySimulation)) {
      // Find the simulation by title or you could add a simulation_id field to the model
      // For now, we'll map based on the linked_fault_id in tags
      const faultId = `FLT_${simulationId.split('_')[1]}`; // Extract number from SIM_XXX

      const simulation = await TrainingScenario.findOne({ tags: faultId });

      if (!simulation) {
        console.log(
          `Simulation for ${simulationId} (${faultId}) not found, skipping...`
        );
        continue;
      }

      simulation.steps = steps;
      await simulation.save();

      console.log(
        `Updated simulation "${simulation.title}" with ${steps.length} steps`
      );
    }

    console.log('Simulation steps import completed successfully');
  } catch (error) {
    console.error('Error importing simulation steps:', error);
  } finally {
    await mongoose.connection.close();
    console.log('Database connection closed');
  }
}

// Run the import
importSimulationSteps();
