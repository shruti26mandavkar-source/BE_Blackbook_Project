const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Name is required'],
      trim: true,
      maxlength: [50, 'Name cannot be more than 50 characters'],
    },
    email: {
      type: String,
      required: [true, 'Email is required'],
      unique: true,
      lowercase: true,
      match: [
        /^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/,
        'Please enter a valid email',
      ],
    },
    password: {
      type: String,
      required: [true, 'Password is required'],
      minlength: [6, 'Password must be at least 6 characters'],
      select: false,
    },
    role: {
      type: String,
      enum: [
        'client',
        'junior_technician',
        'technician_expert',
        'technician',
        'expert',
        'manager',
        'admin',
      ],
      default: 'junior_technician',
    },
    phone: {
      type: String,
      trim: true,
    },
    department: {
      type: String,
      default: 'Field Operations',
    },
    location: {
      type: String,
      default: 'Mumbai, India',
    },
    coordinates: {
      latitude: { type: Number },
      longitude: { type: Number },
    },
    preferredWorkingAreas: [
      {
        type: String,
        trim: true,
      },
    ],
    currentLocation: {
      latitude: { type: Number },
      longitude: { type: Number },
      lastUpdated: { type: Date },
    },
    expertise: [
      {
        type: String,
        enum: [
          'Electrical',
          'Mechanical',
          'Thermal',
          'Control Systems',
          'Safety',
          'Telecom',
          'HVAC',
          'Plumbing',
          'Transformers',
          'Switchgear',
          'LV Lines',
          'Metering',
          'Fiber Optics',
          'Router Configuration',
          'Fiber Networks',
          '5G Equipment',
        ],
      },
    ],
    bio: {
      type: String,
      maxlength: [500, 'Bio cannot be more than 500 characters'],
    },
    avatar: {
      type: String,
      default: null,
    },
    isActive: {
      type: Boolean,
      default: true,
    },
    lastLogin: {
      type: Date,
      default: null,
    },
    preferences: {
      notifications: { type: Boolean, default: true },
      darkMode: { type: Boolean, default: false },
      language: { type: String, default: 'en' },
    },
  },
  {
    timestamps: true,
  }
);

// Encrypt password before saving
userSchema.pre('save', async function (next) {
  if (!this.isModified('password')) {
    next();
  }

  const salt = await bcrypt.genSalt(10);
  this.password = await bcrypt.hash(this.password, salt);
});

// Match password
userSchema.methods.matchPassword = async function (enteredPassword) {
  return await bcrypt.compare(enteredPassword, this.password);
};

// Update last login
userSchema.methods.updateLastLogin = function () {
  this.lastLogin = new Date();
  return this.save();
};

module.exports = mongoose.model('User', userSchema);
