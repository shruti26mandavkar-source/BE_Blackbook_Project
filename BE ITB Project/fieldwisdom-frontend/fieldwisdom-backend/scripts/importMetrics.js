const mongoose = require('mongoose');
const fs = require('fs');
const path = require('path');
require('dotenv').config();

// Import the Metric model
const Metric = require('../models/Metric');

async function importMetrics() {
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
    const csvPath = path.join(__dirname, '../data/metrics.csv');
    const csvData = fs.readFileSync(csvPath, 'utf8');

    // Parse CSV data
    const lines = csvData.split('\n').filter((line) => line.trim());
    const headers = lines[0].split(',').map((h) => h.trim());

    console.log('Headers:', headers);

    // Process each line
    for (let i = 1; i < lines.length; i++) {
      const line = lines[i];
      // Simple CSV parsing - split by comma
      const values = line.split(',').map((val) => val.trim());

      const row = {};
      headers.forEach((header, index) => {
        row[header] = values[index] || '';
      });

      console.log('Processing row:', row);

      // Map CSV fields to Metric schema
      const metric = {
        metricId: row.metric_id,
        name: row.name,
        value:
          row.unit === 'percent' || row.unit === 'out_of_5'
            ? parseFloat(row.value)
            : row.value,
        unit: row.unit,
        timestamp: new Date(row.timestamp),
        dimensionRegion: row.dimension_region || undefined,
        dimensionCategory: row.dimension_category || undefined,
      };

      // Check if metric already exists
      const existingMetric = await Metric.findOne({
        metricId: metric.metricId,
      });
      if (existingMetric) {
        console.log(`Metric "${metric.metricId}" already exists, skipping...`);
        continue;
      }

      // Create new metric
      const newMetric = new Metric(metric);
      await newMetric.save();

      console.log(`Imported metric: ${metric.metricId}`);
    }

    console.log('Metrics import completed successfully');
  } catch (error) {
    console.error('Error importing metrics:', error);
  } finally {
    await mongoose.connection.close();
    console.log('Database connection closed');
  }
}

// Run the import
importMetrics();
