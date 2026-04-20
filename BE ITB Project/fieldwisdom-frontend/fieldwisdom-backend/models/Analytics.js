const mongoose = require('mongoose');

const analyticsSchema = new mongoose.Schema(
  {
    date: {
      type: Date,
      required: true,
      default: Date.now,
    },
    period: {
      type: String,
      enum: ['daily', 'weekly', 'monthly', 'quarterly'],
      required: true,
    },
    metrics: {
      totalUsers: { type: Number, default: 0 },
      activeUsers: { type: Number, default: 0 },
      newRegistrations: { type: Number, default: 0 },
      knowledgeCasesCreated: { type: Number, default: 0 },
      knowledgeCasesViewed: { type: Number, default: 0 },
      trainingSessionsCompleted: { type: Number, default: 0 },
      averageResolutionTime: { type: Number, default: 0 }, // in minutes
      firstTimeFixRate: { type: Number, default: 0 }, // percentage
      customerSatisfaction: { type: Number, default: 0 }, // percentage
      searchQueries: { type: Number, default: 0 },
    },
    categoryDistribution: {
      electrical: { type: Number, default: 0 },
      mechanical: { type: Number, default: 0 },
      thermal: { type: Number, default: 0 },
      control: { type: Number, default: 0 },
      safety: { type: Number, default: 0 },
      other: { type: Number, default: 0 },
    },
    technicianPerformance: [
      {
        technicianId: {
          type: mongoose.Schema.Types.ObjectId,
          ref: 'User',
        },
        casesResolved: { type: Number, default: 0 },
        efficiency: { type: Number, default: 0 }, // percentage
        averageRating: { type: Number, default: 0 },
        trainingCompleted: { type: Number, default: 0 },
      },
    ],
    popularSearches: [
      {
        query: String,
        count: Number,
      },
    ],
  },
  {
    timestamps: true,
  }
);

// Create compound index for efficient querying
analyticsSchema.index({ date: 1, period: 1 });

// Static method to get analytics for a specific period
analyticsSchema.statics.getByPeriod = function (date, period) {
  const startDate = new Date(date);
  let endDate = new Date(date);

  switch (period) {
    case 'daily':
      endDate.setDate(endDate.getDate() + 1);
      break;
    case 'weekly':
      endDate.setDate(endDate.getDate() + 7);
      break;
    case 'monthly':
      endDate.setMonth(endDate.getMonth() + 1);
      break;
    case 'quarterly':
      endDate.setMonth(endDate.getMonth() + 3);
      break;
  }

  return this.findOne({
    date: { $gte: startDate, $lt: endDate },
    period: period,
  });
};

module.exports = mongoose.model('Analytics', analyticsSchema);
