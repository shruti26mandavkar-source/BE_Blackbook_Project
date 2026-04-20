const semanticSearch = require('../ml/semanticSearch');
const faultClassifier = require('../ml/faultClassifier');
const feedbackLearner = require('../ml/feedbackLearner');
const languageTranslator = require('../ml/languageTranslator');
const imageAnalyzer = require('../ml/imageAnalyzer');
const speechToText = require('../ml/speechToText');
const adaptiveLearning = require('../ml/adaptiveLearning');
const KnowledgeCase = require('../models/KnowledgeCase');

class MLController {
  // Semantic search endpoint
  async semanticSearch(req, res) {
    try {
      const { query, maxResults = 5, contextData = {} } = req.body;

      if (!query) {
        return res.status(400).json({ error: 'Query is required' });
      }

      console.log(`🔍 Semantic search for: "${query}"`);

      // Perform semantic search with ML-enhanced ranking
      const searchResults = semanticSearch.search(
        query,
        maxResults,
        contextData
      );

      // Get full case details for results
      const enhancedResults = await Promise.all(
        searchResults.map(async (result) => {
          try {
            const caseDetails = await KnowledgeCase.findById(result.documentId);
            return {
              ...result,
              caseDetails: caseDetails || null,
            };
          } catch (error) {
            return result;
          }
        })
      );

      res.json({
        success: true,
        query,
        results: enhancedResults,
        totalResults: enhancedResults.length,
        analytics: feedbackLearner.getEnhancedAnalytics(),
      });
    } catch (error) {
      console.error('Semantic search error:', error);
      res.status(500).json({
        success: false,
        error: 'Internal server error during search',
      });
    }
  }

  // Classify fault endpoint
  async classifyFault(req, res) {
    try {
      const { description } = req.body;

      if (!description) {
        return res.status(400).json({
          success: false,
          error: 'Description is required',
        });
      }

      console.log(`🤖 Classifying fault: "${description}"`);

      const classification = faultClassifier.classify(description);

      res.json({
        success: true,
        description,
        classification,
        suggestedCategory: classification.category,
        confidence: classification.confidence,
      });
    } catch (error) {
      console.error('Fault classification error:', error);
      res.status(500).json({
        success: false,
        error: 'Internal server error during classification',
      });
    }
  }

  // Record feedback endpoint
  async recordFeedback(req, res) {
    try {
      const { solutionId, query, wasHelpful, userRating } = req.body;

      if (!solutionId || typeof wasHelpful !== 'boolean') {
        return res.status(400).json({
          success: false,
          error: 'solutionId and wasHelpful are required',
        });
      }

      const feedback = feedbackLearner.recordFeedback(
        solutionId,
        query,
        wasHelpful,
        userRating
      );

      res.json({
        success: true,
        feedback,
        solutionStats: feedbackLearner.getSolutionStats(solutionId),
      });
    } catch (error) {
      console.error('Feedback recording error:', error);
      res.status(500).json({
        success: false,
        error: 'Internal server error recording feedback',
      });
    }
  }

  // Record field confirmation endpoint
  async recordFieldConfirmation(req, res) {
    try {
      const {
        solutionId,
        query,
        resolutionSuccessful,
        timeToResolve,
        userValidation,
        contextData = {},
      } = req.body;

      if (!solutionId || typeof resolutionSuccessful !== 'boolean') {
        return res.status(400).json({
          success: false,
          error: 'solutionId and resolutionSuccessful are required',
        });
      }

      const confirmation = feedbackLearner.recordFieldConfirmation(
        solutionId,
        query,
        resolutionSuccessful,
        timeToResolve,
        userValidation,
        contextData
      );

      // Train the model if we have enough data
      const wasTrained = feedbackLearner.trainRankingModel();

      res.json({
        success: true,
        confirmation,
        modelTrained: wasTrained,
        enhancedAnalytics: feedbackLearner.getEnhancedAnalytics(),
      });
    } catch (error) {
      console.error('Field confirmation recording error:', error);
      res.status(500).json({
        success: false,
        error: 'Internal server error recording field confirmation',
      });
    }
  }

  // Get ML system analytics
  async getMLAnalytics(req, res) {
    try {
      const analytics = feedbackLearner.getSystemAnalytics();

      res.json({
        success: true,
        mlSystem: {
          feedbackAnalytics: analytics,
          classifierStatus: {
            isTrained: faultClassifier.isTrained,
            categories: faultClassifier.categories,
          },
          searchStatus: {
            indexedDocuments: semanticSearch.documents.length,
          },
        },
      });
    } catch (error) {
      console.error('ML analytics error:', error);
      res.status(500).json({
        success: false,
        error: 'Internal server error fetching analytics',
      });
    }
  }

  // Initialize ML system with existing data
  async initializeMLSystem(req, res) {
    try {
      await semanticSearch.initializeWithCases();
      faultClassifier.loadModel();

      res.json({
        success: true,
        message: 'ML system initialized successfully',
        stats: {
          indexedCases: semanticSearch.documents.length,
          classifierTrained: faultClassifier.isTrained,
        },
      });
    } catch (error) {
      console.error('ML initialization error:', error);
      res.status(500).json({
        success: false,
        error: 'Internal server error during initialization',
      });
    }
  }

  // Translate text endpoint
  async translateText(req, res) {
    try {
      const { text, targetLanguage = 'en' } = req.body;

      if (!text) {
        return res.status(400).json({
          success: false,
          error: 'Text is required',
        });
      }

      console.log(
        `🌐 Translating text to ${targetLanguage}: "${text.substring(0, 50)}..."`
      );

      const translation = await languageTranslator.translateText(
        text,
        targetLanguage
      );

      res.json({
        success: true,
        translation,
      });
    } catch (error) {
      console.error('Translation error:', error);
      res.status(500).json({
        success: false,
        error: 'Internal server error during translation',
      });
    }
  }

  // Analyze image endpoint
  async analyzeImage(req, res) {
    try {
      if (!req.file) {
        return res.status(400).json({
          success: false,
          error: 'Image file is required',
        });
      }

      const imagePath = req.file.path;
      console.log(`🖼️ Analyzing image: ${req.file.originalname}`);

      const analysis = await imageAnalyzer.processUploadedImage(imagePath);

      res.json({
        success: true,
        analysis,
        summary: imageAnalyzer.getAnalysisSummary(analysis),
      });
    } catch (error) {
      console.error('Image analysis error:', error);
      res.status(500).json({
        success: false,
        error: 'Internal server error during image analysis',
      });
    }
  }

  // Process audio endpoint (fallback for uploaded audio files)
  async processAudio(req, res) {
    try {
      if (!req.file) {
        return res.status(400).json({
          success: false,
          error: 'Audio file is required',
        });
      }

      const audioPath = req.file.path;
      console.log(`🎤 Processing audio: ${req.file.originalname}`);

      const transcription = await speechToText.processAudioFile(audioPath);

      res.json({
        success: true,
        transcription,
      });
    } catch (error) {
      console.error('Audio processing error:', error);
      res.status(500).json({
        success: false,
        error: 'Internal server error during audio processing',
      });
    }
  }

  // Get supported languages
  async getSupportedLanguages(req, res) {
    try {
      const languages = await languageTranslator.getSupportedLanguages();
      const speechLanguages = speechToText.getSupportedLanguages();

      res.json({
        success: true,
        translationLanguages: languages,
        speechLanguages: speechLanguages,
      });
    } catch (error) {
      console.error('Get languages error:', error);
      res.status(500).json({
        success: false,
        error: 'Internal server error fetching languages',
      });
    }
  }
}

module.exports = new MLController();
