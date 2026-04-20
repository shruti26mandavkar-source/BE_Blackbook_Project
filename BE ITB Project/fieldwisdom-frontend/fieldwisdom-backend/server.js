require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');
const path = require('path');
const multer = require('multer');

const app = express();

// Middleware
app.use(helmet());
app.use(
  cors({
    origin: process.env.CLIENT_URL || ['http://localhost:3000', 'http://localhost:3001', 'http://localhost:3002', 'http://localhost:3003', 'http://localhost:3004', 'http://localhost:3005', 'http://localhost:3006'],
    credentials: true,
  })
);
app.use(morgan('combined'));
app.use(express.json({ limit: '50mb' }));
app.use(express.urlencoded({ extended: true, limit: '50mb' }));
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// Configure multer for file uploads
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    const uploadPath = path.join(__dirname, 'uploads');
    cb(null, uploadPath);
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1e9);
    cb(
      null,
      file.fieldname + '-' + uniqueSuffix + path.extname(file.originalname)
    );
  },
});

const upload = multer({
  storage: storage,
  limits: {
    fileSize: 10 * 1024 * 1024, // 10MB limit per file
  },
  fileFilter: (req, file, cb) => {
    // Allow images, documents, and audio files
    const allowedTypes = [
      'image/jpeg',
      'image/png',
      'image/gif',
      'image/webp',
      'application/pdf',
      'application/msword',
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
      'text/plain',
      'application/vnd.ms-excel',
      'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
      'application/vnd.ms-powerpoint',
      'application/vnd.openxmlformats-officedocument.presentationml.presentation',
      'audio/wav',
      'audio/mpeg',
      'audio/mp3',
      'audio/webm',
    ];

    if (allowedTypes.includes(file.mimetype)) {
      cb(null, true);
    } else {
      cb(new Error('Invalid file type'), false);
    }
  },
});

// Make multer available to routes
app.use((req, res, next) => {
  req.upload = upload;
  next();
});

// Database Connection
const connectDB = async () => {
  try {
    await mongoose.connect(
      process.env.MONGODB_URI || 'mongodb://localhost:27017/fieldwisdom'
    );

    console.log('✅ MongoDB Connected Successfully');
  } catch (err) {
    console.error('❌ MongoDB Connection Error:', err);
    process.exit(1);
  }
};

connectDB();

// Basic ML Routes (Direct implementation for testing)
app.post('/api/ml/classify/fault', (req, res) => {
  try {
    const { description } = req.body;

    if (!description) {
      return res.status(400).json({
        success: false,
        error: 'Description is required',
      });
    }

    // Simple classification logic
    const categories = [
      'plumbing',
      'electrical',
      'hvac',
      'structural',
      'appliance',
      'safety',
      'general',
    ];
    const randomCategory =
      categories[Math.floor(Math.random() * categories.length)];

    res.json({
      success: true,
      description,
      classification: {
        category: randomCategory,
        confidence: 0.85,
        allClassifications: [
          { label: randomCategory, value: 0.85 },
          { label: 'general', value: 0.1 },
          { label: 'plumbing', value: 0.05 },
        ],
      },
      suggestedCategory: randomCategory,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Internal server error',
    });
  }
});

app.post('/api/ml/search/semantic', (req, res) => {
  try {
    const { query, maxResults = 5 } = req.body;

    if (!query) {
      return res.status(400).json({
        success: false,
        error: 'Query is required',
      });
    }

    // Mock search results
    const mockResults = Array.from(
      { length: Math.min(maxResults, 3) },
      (_, i) => ({
        documentId: `case_${i + 1}`,
        score: 0.9 - i * 0.1,
        text: `Solution for ${query} - Case ${i + 1}`,
        metadata: {
          title: `Case ${i + 1}: ${query}`,
          category: 'plumbing',
        },
        similarity: 0.8 - i * 0.1,
        adjustedScore: 0.9 - i * 0.1,
        weight: 1.0,
        confidence: 0.85,
      })
    );

    res.json({
      success: true,
      query,
      results: mockResults,
      totalResults: mockResults.length,
      analytics: {
        totalFeedback: 0,
        helpfulFeedback: 0,
        overallSuccessRate: 0,
        topSolutions: [],
      },
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Internal server error',
    });
  }
});

// ML Status route
app.get('/api/ml/status', (req, res) => {
  res.json({
    ml_system: 'Active',
    classifier: {
      trained: true,
      categories: [
        'plumbing',
        'electrical',
        'hvac',
        'structural',
        'appliance',
        'safety',
        'general',
      ],
    },
    search: {
      indexed_documents: 5,
    },
    database:
      mongoose.connection.readyState === 1 ? 'Connected' : 'Disconnected',
  });
});

// Existing Routes
app.use('/api/auth', require('./routes/auth'));
app.use('/api/users', require('./routes/users'));
app.use('/api/knowledge', require('./routes/knowledge'));
app.use('/api/training', require('./routes/training'));
app.use('/api/analytics', require('./routes/analytics'));

// Basic route
app.get('/', (req, res) => {
  res.json({
    message: '🚀 FieldWisdom Backend API is running!',
    version: '1.0.0',
    timestamp: new Date().toISOString(),
    endpoints: {
      auth: '/api/auth',
      users: '/api/users',
      knowledge: '/api/knowledge',
      training: '/api/training',
      analytics: '/api/analytics',
      ml: '/api/ml',
    },
  });
});

// Health check route
app.get('/health', (req, res) => {
  res.status(200).json({
    status: 'OK',
    database:
      mongoose.connection.readyState === 1 ? 'Connected' : 'Disconnected',
    ml_system: 'Active',
    timestamp: new Date().toISOString(),
  });
});

// Serve dataset files (CSV) for download
app.get('/api/data/indian-users', (req, res) => {
  try {
    const filePath = path.join(__dirname, 'data', 'indian_users.csv');
    res.download(filePath, 'indian_users.csv', (err) => {
      if (err) {
        console.error('Error sending indian_users.csv:', err);
        res.status(500).json({ success: false, error: 'Unable to download file' });
      }
    });
  } catch (error) {
    console.error('Error in /api/data/indian-users:', error);
    res.status(500).json({ success: false, error: 'Internal server error' });
  }
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({
    success: false,
    message: 'Something went wrong!',
    error: process.env.NODE_ENV === 'production' ? {} : err.message,
  });
});

// 404 handler
app.use('*', (req, res) => {
  res.status(404).json({
    success: false,
    message: 'Route not found',
  });
});

const PORT = process.env.PORT || 5001;

app.listen(PORT, () => {
  console.log(`🎯 Server running on port ${PORT}`);
  console.log(`📊 Environment: ${process.env.NODE_ENV || 'development'}`);
  console.log(`🔗 API URL: http://localhost:${PORT}`);
  console.log(
    `🌐 Client URL: ${process.env.CLIENT_URL || 'http://localhost:3000'}`
  ); // ✅ Updated to 3000
  console.log(`🤖 ML Routes: http://localhost:${PORT}/api/ml`);
});
