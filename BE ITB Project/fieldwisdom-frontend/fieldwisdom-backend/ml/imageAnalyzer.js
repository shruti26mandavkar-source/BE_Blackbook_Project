const { createWorker } = require('tesseract.js');
const sharp = require('sharp');
const fs = require('fs').promises;
const path = require('path');

class ImageAnalyzer {
  // Analyze image: OCR text extraction and basic classification
  async analyzeImage(imagePath) {
    try {
      const worker = await createWorker();

      // Load language data
      await worker.loadLanguage('eng');
      await worker.initialize('eng');

      // Perform OCR
      const {
        data: { text, confidence },
      } = await worker.recognize(imagePath);

      await worker.terminate();

      // Get image metadata
      const metadata = await sharp(imagePath).metadata();

      // Basic classification based on content keywords
      const classification = this.classifyImageContent(text);

      return {
        extractedText: text.trim(),
        confidence: confidence / 100, // Convert to 0-1 scale
        classification,
        metadata: {
          width: metadata.width,
          height: metadata.height,
          format: metadata.format,
          size: metadata.size,
        },
      };
    } catch (error) {
      console.error('Image analysis error:', error);
      return {
        extractedText: '',
        confidence: 0,
        classification: { category: 'unknown', confidence: 0 },
        error: error.message,
      };
    }
  }

  // Classify image content based on extracted text
  classifyImageContent(text) {
    const lowerText = text.toLowerCase();

    // Field work related keywords
    const categories = {
      plumbing: ['pipe', 'leak', 'water', 'faucet', 'drain', 'plumb'],
      electrical: [
        'wire',
        'circuit',
        'breaker',
        'outlet',
        'switch',
        'voltage',
        'electric',
      ],
      hvac: ['air', 'vent', 'duct', 'heater', 'ac', 'furnace', 'thermostat'],
      tools: [
        'wrench',
        'screwdriver',
        'hammer',
        'pliers',
        'drill',
        'multimeter',
      ],
      safety: ['helmet', 'gloves', 'goggles', 'warning', 'caution', 'danger'],
      equipment: ['pump', 'motor', 'valve', 'gauge', 'meter', 'sensor'],
    };

    let bestCategory = 'general';
    let maxMatches = 0;

    for (const [category, keywords] of Object.entries(categories)) {
      const matches = keywords.filter((keyword) =>
        lowerText.includes(keyword)
      ).length;
      if (matches > maxMatches) {
        maxMatches = matches;
        bestCategory = category;
      }
    }

    return {
      category: bestCategory,
      confidence: maxMatches > 0 ? Math.min(maxMatches / 3, 1) : 0, // Simple confidence
      keywords: categories[bestCategory] || [],
    };
  }

  // Process uploaded image file
  async processUploadedImage(filePath) {
    try {
      // Validate file exists
      await fs.access(filePath);

      // Analyze the image
      const analysis = await this.analyzeImage(filePath);

      // Clean up uploaded file after processing
      try {
        await fs.unlink(filePath);
      } catch (cleanupError) {
        console.warn('Failed to clean up uploaded file:', cleanupError);
      }

      return analysis;
    } catch (error) {
      console.error('Process uploaded image error:', error);
      return {
        extractedText: '',
        confidence: 0,
        classification: { category: 'error', confidence: 0 },
        error: error.message,
      };
    }
  }

  // Get image analysis summary
  getAnalysisSummary(analysis) {
    const { extractedText, classification, confidence } = analysis;

    let summary = `Image Analysis:\n`;
    summary += `• Category: ${classification.category}\n`;
    summary += `• Confidence: ${(classification.confidence * 100).toFixed(1)}%\n`;

    if (extractedText) {
      summary += `• Extracted Text: ${extractedText.substring(0, 200)}${extractedText.length > 200 ? '...' : ''}\n`;
    }

    return summary;
  }
}

module.exports = new ImageAnalyzer();
