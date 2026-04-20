const mongoose = require('mongoose');

const serviceRequestSchema = new mongoose.Schema(
  {
    serviceId: {
      type: String,
      required: true,
      unique: true,
      trim: true,
    },
    customerName: {
      type: String,
      required: true,
      trim: true,
    },
    customerPhone: {
      type: String,
      required: true,
      trim: true,
    },
    serviceAddress: {
      type: String,
      required: true,
      trim: true,
    },
    requestedService: {
      type: String,
      required: true,
      trim: true,
    },
    assignedTechnician: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    scheduledDate: {
      type: Date,
      required: true,
    },
    status: {
      type: String,
      enum: ['Scheduled', 'In Progress', 'Completed', 'Cancelled'],
      default: 'Scheduled',
    },
    customerRating: {
      type: Number,
      min: 1,
      max: 5,
    },
    customerReview: {
      type: String,
      maxlength: [500, 'Review cannot be more than 500 characters'],
    },
    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    completionDate: {
      type: Date,
    },
    notes: [
      {
        content: String,
        createdBy: {
          type: mongoose.Schema.Types.ObjectId,
          ref: 'User',
        },
        createdAt: {
          type: Date,
          default: Date.now,
        },
      },
    ],
  },
  {
    timestamps: true,
  }
);

// Virtual for average rating calculation
serviceRequestSchema.virtual('isOverdue').get(function () {
  return this.status !== 'Completed' && this.scheduledDate < new Date();
});

// Pre-save middleware to set completion date when status changes to completed
serviceRequestSchema.pre('save', function (next) {
  if (
    this.isModified('status') &&
    this.status === 'Completed' &&
    !this.completionDate
  ) {
    this.completionDate = new Date();
  }
  next();
});

module.exports = mongoose.model('ServiceRequest', serviceRequestSchema);
