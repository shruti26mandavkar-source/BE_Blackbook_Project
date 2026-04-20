const mongoose = require('mongoose');

const trainingModuleSchema = new mongoose.Schema(
  {
    moduleId: {
      type: String,
      required: true,
      unique: true,
      trim: true,
    },
    title: {
      type: String,
      required: [true, 'Title is required'],
      trim: true,
      maxlength: [100, 'Title cannot be more than 100 characters'],
    },
    description: {
      type: String,
      required: [true, 'Description is required'],
      trim: true,
      maxlength: [500, 'Description cannot be more than 500 characters'],
    },
    skillLevel: {
      type: String,
      required: true,
      enum: ['Beginner', 'Intermediate', 'Advanced'],
      default: 'Beginner',
    },
    estimatedDurationMinutes: {
      type: Number,
      required: true,
      min: [1, 'Duration must be at least 1 minute'],
      max: [480, 'Duration cannot exceed 8 hours'],
    },
    contentType: {
      type: String,
      required: true,
      enum: [
        'Video & Quiz',
        'Simulation & Assessment',
        'Interactive Tutorial',
        'Document & Test',
      ],
      default: 'Video & Quiz',
    },
    prerequisites: [
      {
        type: String,
        trim: true,
      },
    ],
    isCertificationMandatory: {
      type: Boolean,
      required: true,
      default: true,
    },
    isActive: {
      type: Boolean,
      default: true,
    },
    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
  },
  {
    timestamps: true,
  }
);

// Index for efficient queries
trainingModuleSchema.index({ skillLevel: 1 });
trainingModuleSchema.index({ contentType: 1 });
trainingModuleSchema.index({ isActive: 1 });

// Virtual for formatted duration
trainingModuleSchema.virtual('formattedDuration').get(function () {
  const hours = Math.floor(this.estimatedDurationMinutes / 60);
  const minutes = this.estimatedDurationMinutes % 60;
  if (hours > 0) {
    return `${hours}h ${minutes}m`;
  }
  return `${minutes}m`;
});

// Pre-save middleware to set moduleId if not provided
trainingModuleSchema.pre('save', function (next) {
  if (!this.moduleId) {
    this.moduleId =
      'TRN_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9);
  }
  next();
});

module.exports = mongoose.model('TrainingModule', trainingModuleSchema);
