const mongoose = require('mongoose');
const fs = require('fs');
const path = require('path');
require('dotenv').config();

// Import the ChatbotSession model
const ChatbotSession = require('../models/ChatbotSession');
const User = require('../models/User');

async function importChatbotSessions() {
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
    const csvPath = path.join(__dirname, '../data/chatbot_sessions.csv');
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

      // Find the user by user_id
      let user = null;
      if (row.user_id === 'TECH001') {
        user = await User.findOne({ email: 'ankit.sharma@utilitycorp.com' });
      } else if (row.user_id === 'TECH002') {
        user = await User.findOne({ email: 'sneha.desai@utilitycorp.com' });
      }

      if (!user) {
        console.log(`User with ID ${row.user_id} not found, skipping...`);
        continue;
      }

      // Map CSV fields to ChatbotSession schema
      const chatbotSession = {
        sessionId: row.session_id,
        user: user._id,
        userQuery: row.user_query,
        queryLanguage: row.query_language,
        detectedIntent: row.detected_intent,
        matchedFaultId: row.matched_fault_id || null,
        botResponse: row.bot_response,
        timestamp: new Date(row.timestamp),
      };

      // Check if chatbot session already exists
      const existingSession = await ChatbotSession.findOne({
        sessionId: chatbotSession.sessionId,
      });
      if (existingSession) {
        console.log(
          `Chatbot session "${chatbotSession.sessionId}" already exists, skipping...`
        );
        continue;
      }

      // Create new chatbot session
      const newSession = new ChatbotSession(chatbotSession);
      await newSession.save();

      console.log(`Imported chatbot session: ${chatbotSession.sessionId}`);
    }

    console.log('Chatbot sessions import completed successfully');
  } catch (error) {
    console.error('Error importing chatbot sessions:', error);
  } finally {
    await mongoose.connection.close();
    console.log('Database connection closed');
  }
}

// Run the import
importChatbotSessions();
