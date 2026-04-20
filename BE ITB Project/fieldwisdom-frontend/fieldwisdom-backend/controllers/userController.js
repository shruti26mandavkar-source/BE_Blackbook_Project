const User = require('../models/User');

// @desc    Get all users
// @route   GET /api/users
// @access  Private (Managers and Admins)
exports.getUsers = async (req, res) => {
  try {
    const { page = 1, limit = 10, role, department, search } = req.query;

    // Build query
    let query = {};

    // Filter by role
    if (role) {
      query.role = role;
    }

    // Filter by department
    if (department) {
      query.department = department;
    }

    // Search functionality
    if (search) {
      query.$or = [
        { name: { $regex: search, $options: 'i' } },
        { email: { $regex: search, $options: 'i' } },
        { department: { $regex: search, $options: 'i' } },
      ];
    }

    // Execute query with pagination
    const users = await User.find(query)
      .select('-password')
      .sort({ createdAt: -1 })
      .limit(limit * 1)
      .skip((page - 1) * limit);

    // Get total count for pagination
    const total = await User.countDocuments(query);

    res.status(200).json({
      success: true,
      count: users.length,
      total,
      page: parseInt(page),
      pages: Math.ceil(total / limit),
      data: users,
    });
  } catch (error) {
    console.error('Get users error:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching users',
      error: error.message,
    });
  }
};

// @desc    Get single user
// @route   GET /api/users/:id
// @access  Private
exports.getUser = async (req, res) => {
  try {
    const user = await User.findById(req.params.id).select('-password');

    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User not found',
      });
    }

    // Users can only access their own profile unless they're admin/manager
    if (
      req.user.role !== 'admin' &&
      req.user.role !== 'manager' &&
      req.user.id !== req.params.id
    ) {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to access this user',
      });
    }

    res.status(200).json({
      success: true,
      data: user,
    });
  } catch (error) {
    console.error('Get user error:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching user',
      error: error.message,
    });
  }
};

// @desc    Update user
// @route   PUT /api/users/:id
// @access  Private
exports.updateUser = async (req, res) => {
  try {
    const user = await User.findById(req.params.id);

    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User not found',
      });
    }

    // Users can only update their own profile unless they're admin
    if (req.user.role !== 'admin' && req.user.id !== req.params.id) {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to update this user',
      });
    }

    // Prevent role change for non-admins
    if (req.user.role !== 'admin' && req.body.role) {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to change user role',
      });
    }

    // Fields that can be updated
    const allowedFields = {
      name: req.body.name,
      phone: req.body.phone,
      department: req.body.department,
      location: req.body.location,
      expertise: req.body.expertise,
      bio: req.body.bio,
      preferences: req.body.preferences,
    };

    // Only admins can update these fields
    if (req.user.role === 'admin') {
      allowedFields.role = req.body.role;
      allowedFields.isActive = req.body.isActive;
    }

    // Remove undefined fields
    Object.keys(allowedFields).forEach((key) => {
      if (allowedFields[key] === undefined) {
        delete allowedFields[key];
      }
    });

    const updatedUser = await User.findByIdAndUpdate(
      req.params.id,
      allowedFields,
      {
        new: true,
        runValidators: true,
      }
    ).select('-password');

    res.status(200).json({
      success: true,
      message: 'User updated successfully',
      data: updatedUser,
    });
  } catch (error) {
    console.error('Update user error:', error);
    res.status(500).json({
      success: false,
      message: 'Error updating user',
      error: error.message,
    });
  }
};

// @desc    Delete user
// @route   DELETE /api/users/:id
// @access  Private (Admin only)
exports.deleteUser = async (req, res) => {
  try {
    const user = await User.findById(req.params.id);

    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User not found',
      });
    }

    // Prevent self-deletion
    if (req.user.id === req.params.id) {
      return res.status(400).json({
        success: false,
        message: 'You cannot delete your own account',
      });
    }

    await User.findByIdAndDelete(req.params.id);

    res.status(200).json({
      success: true,
      message: 'User deleted successfully',
    });
  } catch (error) {
    console.error('Delete user error:', error);
    res.status(500).json({
      success: false,
      message: 'Error deleting user',
      error: error.message,
    });
  }
};

// @desc    Get technicians with location information for clients
// @route   GET /api/users/technicians
// @access  Public (for clients to view technicians)
exports.getTechniciansForClients = async (req, res) => {
  try {
    const { specialty, clientLat, clientLng, maxDistance = 50 } = req.query;

    // Build query for technicians
    let query = {
      role: { $in: ['technician', 'expert'] },
      isActive: true,
    };

    // Filter by specialty if provided
    if (specialty) {
      query.expertise = { $in: [specialty] };
    }

    // Get technicians
    const technicians = await User.find(query)
      .select(
        'name location coordinates preferredWorkingAreas expertise rating phone currentLocation'
      )
      .sort({ createdAt: -1 });

    // Calculate distances if client location is provided
    let techniciansWithDistance = technicians.map((tech) => {
      let distance = null;
      let isNearby = false;

      if (
        clientLat &&
        clientLng &&
        tech.coordinates?.latitude &&
        tech.coordinates?.longitude
      ) {
        // Calculate distance using Haversine formula (simplified)
        const R = 6371; // Earth's radius in kilometers
        const dLat =
          ((tech.coordinates.latitude - parseFloat(clientLat)) * Math.PI) / 180;
        const dLng =
          ((tech.coordinates.longitude - parseFloat(clientLng)) * Math.PI) /
          180;
        const a =
          Math.sin(dLat / 2) * Math.sin(dLat / 2) +
          Math.cos((parseFloat(clientLat) * Math.PI) / 180) *
            Math.cos((tech.coordinates.latitude * Math.PI) / 180) *
            Math.sin(dLng / 2) *
            Math.sin(dLng / 2);
        const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
        distance = R * c; // Distance in kilometers
        isNearby = distance <= parseFloat(maxDistance);
      }

      return {
        ...tech.toObject(),
        distance: distance ? Math.round(distance * 10) / 10 : null, // Round to 1 decimal
        isNearby,
        preferredWorkingAreas: tech.preferredWorkingAreas || [],
        rating: tech.rating || 4.5, // Default rating if not set
      };
    });

    // Sort by distance (nearest first) if location provided, otherwise by rating
    if (clientLat && clientLng) {
      techniciansWithDistance.sort((a, b) => {
        if (a.distance === null && b.distance === null) return 0;
        if (a.distance === null) return 1;
        if (b.distance === null) return -1;
        return a.distance - b.distance;
      });
    } else {
      techniciansWithDistance.sort((a, b) => (b.rating || 0) - (a.rating || 0));
    }

    res.status(200).json({
      success: true,
      count: techniciansWithDistance.length,
      data: techniciansWithDistance,
    });
  } catch (error) {
    console.error('Get technicians error:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching technicians',
      error: error.message,
    });
  }
};

// @desc    Get user statistics
// @route   GET /api/users/stats
// @access  Private (Managers and Admins)
exports.getUserStats = async (req, res) => {
  try {
    const totalUsers = await User.countDocuments();
    const usersByRole = await User.aggregate([
      {
        $group: {
          _id: '$role',
          count: { $sum: 1 },
        },
      },
    ]);
    const usersByDepartment = await User.aggregate([
      {
        $group: {
          _id: '$department',
          count: { $sum: 1 },
        },
      },
    ]);
    const activeUsers = await User.countDocuments({
      lastLogin: { $gte: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000) }, // Last 30 days
    });

    res.status(200).json({
      success: true,
      data: {
        totalUsers,
        activeUsers,
        activePercentage: totalUsers > 0 ? (activeUsers / totalUsers) * 100 : 0,
        byRole: usersByRole,
        byDepartment: usersByDepartment,
      },
    });
  } catch (error) {
    console.error('Get user stats error:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching user statistics',
      error: error.message,
    });
  }
};
