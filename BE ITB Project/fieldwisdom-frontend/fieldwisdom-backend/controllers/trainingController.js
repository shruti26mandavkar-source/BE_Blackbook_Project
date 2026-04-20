const TrainingScenario = require('../models/TrainingScenario');

// @desc    Get all training scenarios
// @route   GET /api/training
// @access  Private
exports.getTrainingScenarios = async (req, res) => {
  try {
    const {
      page = 1,
      limit = 10,
      category,
      difficulty,
      equipmentType,
      sortBy = 'createdAt',
      sortOrder = 'desc',
    } = req.query;

    // Build query
    let query = { isActive: true };

    // Filter by category
    if (category) {
      query.category = category;
    }

    // Filter by difficulty
    if (difficulty) {
      query.difficulty = difficulty;
    }

    // Filter by equipment type
    if (equipmentType) {
      query.equipmentType = equipmentType;
    }

    // Sort options
    const sort = {};
    sort[sortBy] = sortOrder === 'desc' ? -1 : 1;

    // Execute query with pagination
    const trainingScenarios = await TrainingScenario.find(query)
      .populate('createdBy', 'name email role')
      .sort(sort)
      .limit(limit * 1)
      .skip((page - 1) * limit);

    // Get total count for pagination
    const total = await TrainingScenario.countDocuments(query);

    res.status(200).json({
      success: true,
      count: trainingScenarios.length,
      total,
      page: parseInt(page),
      pages: Math.ceil(total / limit),
      data: trainingScenarios,
    });
  } catch (error) {
    console.error('Get training scenarios error:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching training scenarios',
      error: error.message,
    });
  }
};

// @desc    Get single training scenario
// @route   GET /api/training/:id
// @access  Private
exports.getTrainingScenario = async (req, res) => {
  try {
    const trainingScenario = await TrainingScenario.findById(
      req.params.id
    ).populate('createdBy', 'name email role department');

    if (!trainingScenario) {
      return res.status(404).json({
        success: false,
        message: 'Training scenario not found',
      });
    }

    res.status(200).json({
      success: true,
      data: trainingScenario,
    });
  } catch (error) {
    console.error('Get training scenario error:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching training scenario',
      error: error.message,
    });
  }
};

// @desc    Create new training scenario
// @route   POST /api/training
// @access  Private (Experts and Admins only)
exports.createTrainingScenario = async (req, res) => {
  try {
    // Add createdBy to request body
    req.body.createdBy = req.user.id;

    const trainingScenario = await TrainingScenario.create(req.body);

    // Populate createdBy field
    await trainingScenario.populate('createdBy', 'name email role');

    res.status(201).json({
      success: true,
      message: 'Training scenario created successfully',
      data: trainingScenario,
    });
  } catch (error) {
    console.error('Create training scenario error:', error);
    res.status(500).json({
      success: false,
      message: 'Error creating training scenario',
      error: error.message,
    });
  }
};

// @desc    Update training scenario
// @route   PUT /api/training/:id
// @access  Private (Experts and Admins only)
exports.updateTrainingScenario = async (req, res) => {
  try {
    let trainingScenario = await TrainingScenario.findById(req.params.id);

    if (!trainingScenario) {
      return res.status(404).json({
        success: false,
        message: 'Training scenario not found',
      });
    }

    trainingScenario = await TrainingScenario.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,
        runValidators: true,
      }
    ).populate('createdBy', 'name email role');

    res.status(200).json({
      success: true,
      message: 'Training scenario updated successfully',
      data: trainingScenario,
    });
  } catch (error) {
    console.error('Update training scenario error:', error);
    res.status(500).json({
      success: false,
      message: 'Error updating training scenario',
      error: error.message,
    });
  }
};

// @desc    Submit training session results
// @route   POST /api/training/:id/submit
// @access  Private
exports.submitTrainingResults = async (req, res) => {
  try {
    const { answers, timeTaken } = req.body; // timeTaken in seconds

    const trainingScenario = await TrainingScenario.findById(req.params.id);

    if (!trainingScenario) {
      return res.status(404).json({
        success: false,
        message: 'Training scenario not found',
      });
    }

    // Calculate score
    let correctAnswers = 0;
    trainingScenario.steps.forEach((step, index) => {
      if (answers[index] === step.correctAnswer) {
        correctAnswers++;
      }
    });

    const score = (correctAnswers / trainingScenario.steps.length) * 100;
    const isSuccessful = score >= 70; // 70% threshold for success

    // Update training scenario stats
    await trainingScenario.updateStats(isSuccessful, timeTaken, score);

    res.status(200).json({
      success: true,
      data: {
        score: Math.round(score),
        correctAnswers,
        totalQuestions: trainingScenario.steps.length,
        isSuccessful,
        timeTaken,
      },
    });
  } catch (error) {
    console.error('Submit training results error:', error);
    res.status(500).json({
      success: false,
      message: 'Error submitting training results',
      error: error.message,
    });
  }
};

// @desc    Get training statistics
// @route   GET /api/training/stats/overview
// @access  Private
exports.getTrainingStats = async (req, res) => {
  try {
    const totalScenarios = await TrainingScenario.countDocuments({
      isActive: true,
    });
    const scenariosByCategory = await TrainingScenario.aggregate([
      { $match: { isActive: true } },
      { $group: { _id: '$category', count: { $sum: 1 } } },
    ]);
    const scenariosByDifficulty = await TrainingScenario.aggregate([
      { $match: { isActive: true } },
      { $group: { _id: '$difficulty', count: { $sum: 1 } } },
    ]);

    // Calculate overall completion stats
    const overallStats = await TrainingScenario.aggregate([
      { $match: { isActive: true } },
      {
        $group: {
          _id: null,
          totalAttempts: { $sum: '$completionStats.totalAttempts' },
          successfulCompletions: {
            $sum: '$completionStats.successfulCompletions',
          },
          averageScore: { $avg: '$completionStats.averageScore' },
          averageTime: { $avg: '$completionStats.averageTime' },
        },
      },
    ]);

    const stats = overallStats[0] || {
      totalAttempts: 0,
      successfulCompletions: 0,
      averageScore: 0,
      averageTime: 0,
    };

    res.status(200).json({
      success: true,
      data: {
        totalScenarios,
        scenariosByCategory,
        scenariosByDifficulty,
        completionStats: {
          totalAttempts: stats.totalAttempts,
          successfulCompletions: stats.successfulCompletions,
          successRate:
            stats.totalAttempts > 0
              ? (stats.successfulCompletions / stats.totalAttempts) * 100
              : 0,
          averageScore: Math.round(stats.averageScore || 0),
          averageTime: Math.round(stats.averageTime || 0),
        },
      },
    });
  } catch (error) {
    console.error('Get training stats error:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching training statistics',
      error: error.message,
    });
  }
};
