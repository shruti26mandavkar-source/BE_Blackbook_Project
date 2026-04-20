const mongoose = require('mongoose');

const knowledgeCaseSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Title is required'],
      trim: true,
      maxlength: [200, 'Title cannot be more than 200 characters'],
    },
    equipmentType: {
      type: String,
      required: [true, 'Equipment type is required'],
      enum: [
        'transformer',
        'generator',
        'switchgear',
        'motor',
        'pump',
        'compressor',
        'control_panel',
        'other',
      ],
    },
    faultCategory: {
      type: String,
      required: [true, 'Fault category is required'],
      enum: [
        'electrical',
        'mechanical',
        'thermal',
        'control',
        'safety',
        'software',
        'other',
      ],
    },
    severity: {
      type: String,
      enum: ['low', 'medium', 'high', 'critical'],
      default: 'medium',
    },
    problemDescription: {
      type: String,
      required: [true, 'Problem description is required'],
      maxlength: [
        2000,
        'Problem description cannot be more than 2000 characters',
      ],
    },
    solutionSteps: {
      type: [String],
      required: [true, 'Solution steps are required'],
      validate: {
        validator: function (steps) {
          return steps.length > 0 && steps.every((step) => step.length > 0);
        },
        message: 'At least one solution step is required',
      },
    },
    symptoms: [String],
    toolsRequired: [String],
    safetyPrecautions: [String],
    images: [
      {
        filename: String,
        originalName: String,
        path: String,
        size: Number,
        uploadDate: {
          type: Date,
          default: Date.now,
        },
      },
    ],
    files: [
      {
        filename: String,
        originalName: String,
        path: String,
        size: Number,
        mimeType: String,
        uploadDate: {
          type: Date,
          default: Date.now,
        },
      },
    ],
    audioRecordings: [
      {
        filename: String,
        originalName: String,
        path: String,
        size: Number,
        duration: Number,
        uploadDate: {
          type: Date,
          default: Date.now,
        },
      },
    ],
    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    verifiedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      default: null,
    },
    status: {
      type: String,
      enum: ['draft', 'published', 'archived', 'under_review'],
      default: 'draft',
    },
    tags: [String],
    views: {
      type: Number,
      default: 0,
    },
    successRate: {
      type: Number,
      default: 0,
      min: 0,
      max: 100,
    },
    ratings: [
      {
        user: {
          type: mongoose.Schema.Types.ObjectId,
          ref: 'User',
        },
        rating: {
          type: Number,
          min: 1,
          max: 5,
        },
        comment: String,
        createdAt: {
          type: Date,
          default: Date.now,
        },
      },
    ],
    averageRating: {
      type: Number,
      default: 0,
      min: 0,
      max: 5,
    },
  },
  {
    timestamps: true,
  }
);

// Update average rating when new rating is added
knowledgeCaseSchema.methods.updateAverageRating = function () {
  if (this.ratings.length === 0) {
    this.averageRating = 0;
    return;
  }

  const sum = this.ratings.reduce((acc, rating) => acc + rating.rating, 0);
  this.averageRating = (sum / this.ratings.length).toFixed(1);
};

// Increment views
knowledgeCaseSchema.methods.incrementViews = function () {
  this.views += 1;
  return this.save();
};

// Text search index
knowledgeCaseSchema.index({
  title: 'text',
  problemDescription: 'text',
  solutionSteps: 'text',
  tags: 'text',
});

module.exports = mongoose.model('KnowledgeCase', knowledgeCaseSchema);
