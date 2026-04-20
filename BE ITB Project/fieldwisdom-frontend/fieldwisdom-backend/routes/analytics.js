const express = require('express');
const {
  getDashboardAnalytics,
  getKnowledgeAnalytics,
  getUserPerformance,
} = require('../controllers/analyticsController');
const { protect, authorize } = require('../middleware/auth');

const router = express.Router();

router.get(
  '/dashboard',
  protect,
  authorize('manager', 'admin'),
  getDashboardAnalytics
);
router.get(
  '/knowledge',
  protect,
  authorize('manager', 'admin'),
  getKnowledgeAnalytics
);
router.get(
  '/user-performance',
  protect,
  authorize('manager', 'admin'),
  getUserPerformance
);

module.exports = router;
