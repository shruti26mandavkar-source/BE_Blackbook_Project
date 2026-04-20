const mongoose = require('mongoose');
const csv = require('csv-parser');
const fs = require('fs');
const path = require('path');
const KnowledgeCase = require('../models/KnowledgeCase');
const User = require('../models/User');
require('dotenv').config();

const importFaults = async () => {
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
    fs.createReadStream(path.join(__dirname, '../data/faults.csv'))
      .pipe(csv())
      .on('data', (data) => results.push(data))
      .on('end', async () => {
        console.log('CSV file successfully processed');

        for (const row of results) {
          try {
            // Find the user who created this fault case
            const createdByUser = await User.findOne({ name: row.created_by });
            if (!createdByUser) {
              console.log(
                `User ${row.created_by} not found, skipping fault ${row.fault_id}`
              );
              continue;
            }

            // Map CSV fields to KnowledgeCase model
            const faultData = {
              title: row.title,
              equipmentType: mapEquipmentType(row.equipment),
              faultCategory: mapFaultCategory(row.category),
              severity: mapSeverity(row.complexity_level),
              problemDescription: row.description,
              solutionSteps: row.solution
                ? row.solution
                    .split('. ')
                    .map((step) => step.replace(/^\d+\.\s*/, '').trim())
                : [],
              symptoms: row.symptoms ? row.symptoms.split(', ') : [],
              tags: row.keywords ? row.keywords.split(', ') : [],
              createdBy: createdByUser._id,
              status: 'published', // Set as published since these are verified cases
            };

            // Check if fault already exists
            const existingFault = await KnowledgeCase.findOne({
              title: faultData.title,
            });
            if (existingFault) {
              console.log(`Fault ${faultData.title} already exists, skipping`);
              continue;
            }

            // Create new fault case
            const fault = new KnowledgeCase(faultData);
            await fault.save();
            console.log(`Fault ${faultData.title} imported successfully`);
          } catch (error) {
            console.error(`Error importing fault ${row.title}:`, error.message);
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

// Helper functions to map CSV values to model enums
function mapEquipmentType(equipment) {
  const equipmentMap = {
    '500 kVA Oil Cooled Transformer': 'transformer',
    'SM-100 Smart Meter': 'other',
    'Single Mode Fiber Cable': 'other',
  };
  return equipmentMap[equipment] || 'other';
}

function mapFaultCategory(category) {
  const categoryMap = {
    'Power Distribution': 'electrical',
    Metering: 'electrical',
    Telecom: 'other',
  };
  return categoryMap[category] || 'other';
}

function mapSeverity(complexity) {
  const severityMap = {
    Low: 'low',
    Medium: 'medium',
    High: 'high',
  };
  return severityMap[complexity] || 'medium';
}

importFaults();
