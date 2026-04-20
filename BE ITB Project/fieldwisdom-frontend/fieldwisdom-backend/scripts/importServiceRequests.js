const mongoose = require('mongoose');
const fs = require('fs');
const path = require('path');
require('dotenv').config();

// Import the ServiceRequest model
const ServiceRequest = require('../models/ServiceRequest');
const User = require('../models/User');

async function importServiceRequests() {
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
    const csvPath = path.join(__dirname, '../data/service_requests.csv');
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

      // Find the assigned technician by user_id from the CSV
      let technician = null;

      if (row.assigned_technician_id === 'TECH001') {
        technician = await User.findOne({
          email: 'ankit.sharma@utilitycorp.com',
        });
      } else if (row.assigned_technician_id === 'TECH002') {
        technician = await User.findOne({
          email: 'sneha.desai@utilitycorp.com',
        });
      }

      if (!technician) {
        console.log(
          `Technician with ID ${row.assigned_technician_id} not found, skipping...`
        );
        continue;
      }

      // Map CSV fields to ServiceRequest schema
      const serviceRequest = {
        serviceId: row.service_id,
        customerName: row.customer_name,
        customerPhone: row.customer_phone,
        serviceAddress: row.service_address,
        requestedService: row.requested_service,
        assignedTechnician: technician._id,
        scheduledDate: new Date(row.scheduled_date),
        status: row.status,
        createdBy: defaultUser._id,
      };

      // Add optional fields if present
      if (row.customer_rating && row.customer_rating !== '') {
        serviceRequest.customerRating = parseInt(row.customer_rating);
      }
      if (row.customer_review && row.customer_review !== '') {
        serviceRequest.customerReview = row.customer_review;
      }

      // Check if service request already exists
      const existingRequest = await ServiceRequest.findOne({
        serviceId: serviceRequest.serviceId,
      });
      if (existingRequest) {
        console.log(
          `Service request "${serviceRequest.serviceId}" already exists, skipping...`
        );
        continue;
      }

      // Create new service request
      const newRequest = new ServiceRequest(serviceRequest);
      await newRequest.save();

      console.log(`Imported service request: ${serviceRequest.serviceId}`);
    }

    console.log('Service requests import completed successfully');
  } catch (error) {
    console.error('Error importing service requests:', error);
  } finally {
    await mongoose.connection.close();
    console.log('Database connection closed');
  }
}

// Run the import
importServiceRequests();
