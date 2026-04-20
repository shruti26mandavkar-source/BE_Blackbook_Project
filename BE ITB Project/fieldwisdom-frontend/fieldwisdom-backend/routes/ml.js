const express = require('express');
const router = express.Router();
const mlController = require('../controllers/mlController');
const auth = require('../middleware/auth');
const { upload, handleUploadErrors } = require('../middleware/upload');

// ML Search and Classification Routes
router.post('/search/semantic', auth, (req, res) =>
  mlController.semanticSearch(req, res)
);
router.post('/classify/fault', auth, (req, res) =>
  mlController.classifyFault(req, res)
);
router.post('/feedback/record', auth, (req, res) =>
  mlController.recordFeedback(req, res)
);
router.post('/confirmation/record', auth, (req, res) =>
  mlController.recordFieldConfirmation(req, res)
);
router.get('/analytics', auth, (req, res) =>
  mlController.getMLAnalytics(req, res)
);
router.post('/initialize', auth, (req, res) =>
  mlController.initializeMLSystem(req, res)
);

// New multimedia and language routes
router.post('/translate', auth, (req, res) =>
  mlController.translateText(req, res)
);
router.post(
  '/analyze-image',
  auth,
  upload.single('image'),
  handleUploadErrors,
  (req, res) => mlController.analyzeImage(req, res)
);
router.post(
  '/process-audio',
  auth,
  upload.single('audio'),
  handleUploadErrors,
  (req, res) => mlController.processAudio(req, res)
);
router.get('/languages', auth, (req, res) =>
  mlController.getSupportedLanguages(req, res)
);

module.exports = router;
