const mongoose = require('mongoose');

const metricSchema = new mongoose.Schema(
  {
    metricId: {
      type: String,
      required: true,
      unique: true,
      trim: true,
    },
    name: {
      type: String,
      required: [true, 'Metric name is required'],
      trim: true,
      maxlength: [100, 'Metric name cannot be more than 100 characters'],
    },
    value: {
      type: mongoose.Schema.Types.Mixed,
      required: [true, 'Metric value is required'],
    },
    unit: {
      type: String,
      required: [true, 'Unit is required'],
      trim: true,
      maxlength: [20, 'Unit cannot be more than 20 characters'],
    },
    timestamp: {
      type: Date,
      required: [true, 'Timestamp is required'],
      default: Date.now,
    },
    dimensionRegion: {
      type: String,
      trim: true,
      maxlength: [50, 'Region cannot be more than 50 characters'],
    },
    dimensionCategory: {
      type: String,
      trim: true,
      maxlength: [50, 'Category cannot be more than 50 characters'],
    },
    isActive: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true,
  }
);

// Index for efficient queries
metricSchema.index({ metricId: 1 });
metricSchema.index({ timestamp: -1 });
metricSchema.index({ dimensionRegion: 1 });
metricSchema.index({ dimensionCategory: 1 });

// Virtual for formatted value
metricSchema.virtual('formattedValue').get(function () {
  if (this.unit === 'percent') {
    return `${this.value}%`;
  } else if (this.unit === 'out_of_5') {
    return `${this.value}/5`;
  } else if (this.unit === 'minutes') {
    return `${this.value} min`;
  } else {
    return `${this.value} ${this.unit}`;
  }
});

// Pre-save middleware to set metricId if not provided
metricSchema.pre('save', function (next) {
  if (!this.metricId) {
    this.metricId =
      'METRIC_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9);
  }
  next();
});

module.exports = mongoose.model('Metric', metricSchema);
