const express = require('express');
const router = express.Router();
const {
  getKnowledgeCases,
  getKnowledgeCase,
  createKnowledgeCase,
  updateKnowledgeCase,
  deleteKnowledgeCase,
  addRating,
  searchKnowledgeCases,
} = require('../controllers/knowledgeController');
const { protect } = require('../middleware/auth');

// Get all knowledge cases
router.get('/', protect, getKnowledgeCases);

// Get single knowledge case
router.get('/:id', protect, getKnowledgeCase);

// Create new knowledge case with file uploads
router.post(
  '/',
  protect,
  (req, res, next) => {
    const upload = req.upload.fields([
      { name: 'images', maxCount: 10 },
      { name: 'files', maxCount: 10 },
      { name: 'audioRecordings', maxCount: 5 },
    ]);
    upload(req, res, (err) => {
      if (err) {
        return res.status(400).json({ success: false, message: err.message });
      }
      next();
    });
  },
  createKnowledgeCase
);

// Update knowledge case with file uploads
router.put(
  '/:id',
  protect,
  (req, res, next) => {
    const upload = req.upload.fields([
      { name: 'images', maxCount: 10 },
      { name: 'files', maxCount: 10 },
      { name: 'audioRecordings', maxCount: 5 },
    ]);
    upload(req, res, (err) => {
      if (err) {
        return res.status(400).json({ success: false, message: err.message });
      }
      next();
    });
  },
  updateKnowledgeCase
);

// Delete knowledge case
router.delete('/:id', protect, deleteKnowledgeCase);

// Add rating to knowledge case
router.post('/:id/ratings', protect, addRating);

// Search knowledge cases
router.get('/search', protect, searchKnowledgeCases);

module.exports = router;
