const express = require('express');
const {
  getTrainingScenarios,
  getTrainingScenario,
  createTrainingScenario,
  updateTrainingScenario,
  submitTrainingResults,
  getTrainingStats,
} = require('../controllers/trainingController');
const { protect, authorize } = require('../middleware/auth');

const router = express.Router();

router
  .route('/')
  .get(protect, getTrainingScenarios)
  .post(protect, authorize('expert', 'admin'), createTrainingScenario);

router.get('/stats/overview', protect, getTrainingStats);

router
  .route('/:id')
  .get(protect, getTrainingScenario)
  .put(protect, authorize('expert', 'admin'), updateTrainingScenario);

router.post('/:id/submit', protect, submitTrainingResults);

module.exports = router;
