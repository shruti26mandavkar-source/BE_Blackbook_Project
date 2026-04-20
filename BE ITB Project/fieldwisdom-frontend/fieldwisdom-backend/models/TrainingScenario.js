const mongoose = require('mongoose');

const stepSchema = new mongoose.Schema({
  question: {
    type: String,
    required: true,
    maxlength: [500, 'Question cannot be more than 500 characters'],
  },
  options: [
    {
      type: String,
      required: true,
    },
  ],
  correctAnswer: {
    type: Number,
    required: true,
    min: 0,
  },
  explanation: {
    type: String,
    required: true,
    maxlength: [1000, 'Explanation cannot be more than 1000 characters'],
  },
  image: {
    filename: String,
    path: String,
  },
});

const trainingScenarioSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Title is required'],
      trim: true,
      maxlength: [200, 'Title cannot be more than 200 characters'],
    },
    description: {
      type: String,
      required: [true, 'Description is required'],
      maxlength: [1000, 'Description cannot be more than 1000 characters'],
    },
    category: {
      type: String,
      required: true,
      enum: [
        'electrical',
        'mechanical',
        'safety',
        'troubleshooting',
        'maintenance',
        'installation',
      ],
    },
    difficulty: {
      type: String,
      enum: ['beginner', 'intermediate', 'advanced'],
      default: 'intermediate',
    },
    estimatedDuration: {
      type: Number, // in minutes
      required: true,
      min: [1, 'Duration must be at least 1 minute'],
    },
    steps: [stepSchema],
    equipmentType: {
      type: String,
      required: true,
    },
    prerequisites: [String],
    learningObjectives: [String],
    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    isActive: {
      type: Boolean,
      default: true,
    },
    completionStats: {
      totalAttempts: { type: Number, default: 0 },
      successfulCompletions: { type: Number, default: 0 },
      averageScore: { type: Number, default: 0 },
      averageTime: { type: Number, default: 0 }, // in seconds
    },
    tags: [String],
  },
  {
    timestamps: true,
  }
);

// Calculate completion rate
trainingScenarioSchema.virtual('completionRate').get(function () {
  if (this.completionStats.totalAttempts === 0) return 0;
  return (
    (this.completionStats.successfulCompletions /
      this.completionStats.totalAttempts) *
    100
  );
});

// Update completion stats
trainingScenarioSchema.methods.updateStats = function (
  isSuccessful,
  timeTaken,
  score
) {
  this.completionStats.totalAttempts += 1;

  if (isSuccessful) {
    this.completionStats.successfulCompletions += 1;
  }

  // Update average score
  const totalScore =
    this.completionStats.averageScore *
      (this.completionStats.totalAttempts - 1) +
    score;
  this.completionStats.averageScore =
    totalScore / this.completionStats.totalAttempts;

  // Update average time
  const totalTime =
    this.completionStats.averageTime *
      (this.completionStats.totalAttempts - 1) +
    timeTaken;
  this.completionStats.averageTime =
    totalTime / this.completionStats.totalAttempts;

  return this.save();
};

module.exports = mongoose.model('TrainingScenario', trainingScenarioSchema);
