const Analytics = require('../models/Analytics');
const User = require('../models/User');
const KnowledgeCase = require('../models/KnowledgeCase');
const TrainingScenario = require('../models/TrainingScenario');

// @desc    Get analytics dashboard data
// @route   GET /api/analytics/dashboard
// @access  Private (Managers and Admins)
exports.getDashboardAnalytics = async (req, res) => {
  try {
    const { period = 'monthly' } = req.query;

    // Calculate date range based on period
    const endDate = new Date();
    const startDate = new Date();

    switch (period) {
      case 'weekly':
        startDate.setDate(startDate.getDate() - 7);
        break;
      case 'monthly':
        startDate.setMonth(startDate.getMonth() - 1);
        break;
      case 'quarterly':
        startDate.setMonth(startDate.getMonth() - 3);
        break;
      default:
        startDate.setMonth(startDate.getMonth() - 1);
    }

    // Get basic counts
    const totalUsers = await User.countDocuments();
    const activeUsers = await User.countDocuments({
      lastLogin: { $gte: startDate },
    });
    const totalKnowledgeCases = await KnowledgeCase.countDocuments({
      status: 'published',
    });
    const totalTrainingScenarios = await TrainingScenario.countDocuments({
      isActive: true,
    });

    // Get knowledge cases by category
    const casesByCategory = await KnowledgeCase.aggregate([
      { $match: { status: 'published' } },
      { $group: { _id: '$faultCategory', count: { $sum: 1 } } },
    ]);

    // Get training completion stats
    const trainingStats = await TrainingScenario.aggregate([
      { $match: { isActive: true } },
      {
        $group: {
          _id: null,
          totalAttempts: { $sum: '$completionStats.totalAttempts' },
          successfulCompletions: {
            $sum: '$completionStats.successfulCompletions',
          },
          averageScore: { $avg: '$completionStats.averageScore' },
        },
      },
    ]);

    // Get recent activity
    const recentKnowledgeCases = await KnowledgeCase.find({
      status: 'published',
    })
      .populate('createdBy', 'name role')
      .sort({ createdAt: -1 })
      .limit(5);

    const trainingStatsData = trainingStats[0] || {
      totalAttempts: 0,
      successfulCompletions: 0,
      averageScore: 0,
    };

    res.status(200).json({
      success: true,
      data: {
        overview: {
          totalUsers,
          activeUsers,
          totalKnowledgeCases,
          totalTrainingScenarios,
          activeUserPercentage:
            totalUsers > 0 ? (activeUsers / totalUsers) * 100 : 0,
        },
        knowledgeCases: {
          byCategory: casesByCategory,
          recent: recentKnowledgeCases,
        },
        training: {
          totalAttempts: trainingStatsData.totalAttempts,
          successfulCompletions: trainingStatsData.successfulCompletions,
          successRate:
            trainingStatsData.totalAttempts > 0
              ? (trainingStatsData.successfulCompletions /
                  trainingStatsData.totalAttempts) *
                100
              : 0,
          averageScore: Math.round(trainingStatsData.averageScore || 0),
        },
        period: {
          type: period,
          startDate,
          endDate,
        },
      },
    });
  } catch (error) {
    console.error('Get dashboard analytics error:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching dashboard analytics',
      error: error.message,
    });
  }
};

// @desc    Get knowledge base analytics
// @route   GET /api/analytics/knowledge
// @access  Private (Managers and Admins)
exports.getKnowledgeAnalytics = async (req, res) => {
  try {
    const { period = 'monthly' } = req.query;

    // Calculate date range
    const endDate = new Date();
    const startDate = new Date();
    startDate.setMonth(startDate.getMonth() - (period === 'quarterly' ? 3 : 1));

    // Knowledge cases created in period
    const casesCreated = await KnowledgeCase.countDocuments({
      createdAt: { $gte: startDate, $lte: endDate },
    });

    // Most viewed knowledge cases
    const mostViewed = await KnowledgeCase.find({ status: 'published' })
      .populate('createdBy', 'name role')
      .sort({ views: -1 })
      .limit(10);

    // Top rated knowledge cases
    const topRated = await KnowledgeCase.find({
      status: 'published',
      averageRating: { $gt: 0 },
    })
      .populate('createdBy', 'name role')
      .sort({ averageRating: -1 })
      .limit(10);

    // Cases by equipment type
    const casesByEquipment = await KnowledgeCase.aggregate([
      { $match: { status: 'published' } },
      { $group: { _id: '$equipmentType', count: { $sum: 1 } } },
    ]);

    // Cases by severity
    const casesBySeverity = await KnowledgeCase.aggregate([
      { $match: { status: 'published' } },
      { $group: { _id: '$severity', count: { $sum: 1 } } },
    ]);

    res.status(200).json({
      success: true,
      data: {
        summary: {
          totalCases: await KnowledgeCase.countDocuments({
            status: 'published',
          }),
          casesCreated,
          averageRating: await KnowledgeCase.aggregate([
            { $match: { status: 'published', averageRating: { $gt: 0 } } },
            { $group: { _id: null, avgRating: { $avg: '$averageRating' } } },
          ]).then((result) => result[0]?.avgRating || 0),
          totalViews: await KnowledgeCase.aggregate([
            { $match: { status: 'published' } },
            { $group: { _id: null, totalViews: { $sum: '$views' } } },
          ]).then((result) => result[0]?.totalViews || 0),
        },
        mostViewed,
        topRated,
        distribution: {
          byEquipment: casesByEquipment,
          bySeverity: casesBySeverity,
        },
        period: {
          type: period,
          startDate,
          endDate,
        },
      },
    });
  } catch (error) {
    console.error('Get knowledge analytics error:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching knowledge analytics',
      error: error.message,
    });
  }
};

// @desc    Get user performance analytics
// @route   GET /api/analytics/user-performance
// @access  Private (Managers and Admins)
exports.getUserPerformance = async (req, res) => {
  try {
    const users = await User.find({ role: { $in: ['technician', 'expert'] } })
      .select('name email role department location lastLogin expertise')
      .sort({ name: 1 });

    // Get knowledge cases created by each user
    const userPerformance = await Promise.all(
      users.map(async (user) => {
        const casesCreated = await KnowledgeCase.countDocuments({
          createdBy: user._id,
          status: 'published',
        });

        const casesRated = await KnowledgeCase.countDocuments({
          createdBy: user._id,
          'ratings.0': { $exists: true },
        });

        const averageRating = await KnowledgeCase.aggregate([
          { $match: { createdBy: user._id, averageRating: { $gt: 0 } } },
          { $group: { _id: null, avgRating: { $avg: '$averageRating' } } },
        ]).then((result) => result[0]?.avgRating || 0);

        return {
          user: {
            id: user._id,
            name: user.name,
            email: user.email,
            role: user.role,
            department: user.department,
            location: user.location,
            expertise: user.expertise,
            lastLogin: user.lastLogin,
          },
          performance: {
            casesCreated,
            casesRated,
            averageRating: Math.round(averageRating * 10) / 10,
            contributionScore: casesCreated * 2 + casesRated * 3, // Simple scoring algorithm
          },
        };
      })
    );

    // Sort by contribution score
    userPerformance.sort(
      (a, b) =>
        b.performance.contributionScore - a.performance.contributionScore
    );

    res.status(200).json({
      success: true,
      data: userPerformance,
    });
  } catch (error) {
    console.error('Get user performance error:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching user performance analytics',
      error: error.message,
    });
  }
};
