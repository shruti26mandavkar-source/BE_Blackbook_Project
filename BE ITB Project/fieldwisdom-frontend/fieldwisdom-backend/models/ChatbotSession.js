const mongoose = require('mongoose');

const chatbotSessionSchema = new mongoose.Schema(
  {
    sessionId: {
      type: String,
      required: true,
      unique: true,
      trim: true,
    },
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    userQuery: {
      type: String,
      required: true,
      trim: true,
    },
    queryLanguage: {
      type: String,
      required: true,
      enum: [
        'English',
        'Hindi',
        'Marathi',
        'Tamil',
        'Telugu',
        'Kannada',
        'Malayalam',
        'Bengali',
        'Gujarati',
        'Punjabi',
        'Urdu',
      ],
      default: 'English',
    },
    detectedIntent: {
      type: String,
      required: true,
      enum: [
        'fault_assistance',
        'general_query',
        'training_request',
        'equipment_info',
        'safety_guidance',
      ],
      default: 'general_query',
    },
    matchedFaultId: {
      type: String,
      trim: true,
    },
    botResponse: {
      type: String,
      required: true,
      trim: true,
    },
    timestamp: {
      type: Date,
      required: true,
      default: Date.now,
    },
    responseRating: {
      type: Number,
      min: 1,
      max: 5,
    },
    userFeedback: {
      type: String,
      maxlength: [500, 'Feedback cannot be more than 500 characters'],
    },
    sessionDuration: {
      type: Number, // in seconds
      min: 0,
    },
    isResolved: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: true,
  }
);

// Index for efficient queries
chatbotSessionSchema.index({ user: 1, timestamp: -1 });
chatbotSessionSchema.index({ detectedIntent: 1 });
chatbotSessionSchema.index({ matchedFaultId: 1 });

// Virtual for formatted timestamp
chatbotSessionSchema.virtual('formattedTimestamp').get(function () {
  return this.timestamp.toISOString();
});

// Pre-save middleware to set sessionId if not provided
chatbotSessionSchema.pre('save', function (next) {
  if (!this.sessionId) {
    this.sessionId =
      'CHAT_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9);
  }
  next();
});

module.exports = mongoose.model('ChatbotSession', chatbotSessionSchema);
