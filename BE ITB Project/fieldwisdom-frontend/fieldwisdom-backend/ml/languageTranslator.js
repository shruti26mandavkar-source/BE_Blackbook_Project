const { Translate } = require('@google-cloud/translate').v2;

// Initialize the client (requires GOOGLE_APPLICATION_CREDENTIALS or API key)
let translateClient;
try {
  translateClient = new Translate();
} catch (error) {
  console.warn('Google Translate client not initialized:', error.message);
}

class LanguageTranslator {
  // Detect language of the text
  async detectLanguage(text) {
    try {
      if (!translateClient) {
        // Fallback: simple language detection
        return this.simpleLanguageDetection(text);
      }

      const [detection] = await translateClient.detect(text);
      return {
        language: detection.language,
        confidence: detection.confidence,
      };
    } catch (error) {
      console.error('Language detection error:', error);
      return this.simpleLanguageDetection(text);
    }
  }

  // Translate text to target language (default: English)
  async translateText(text, targetLanguage = 'en') {
    try {
      if (!translateClient) {
        // Fallback: return original text
        return {
          translatedText: text,
          originalLanguage: 'unknown',
          targetLanguage: targetLanguage,
        };
      }

      const [translation] = await translateClient.translate(
        text,
        targetLanguage
      );
      const detection = await this.detectLanguage(text);

      return {
        translatedText: translation,
        originalLanguage: detection.language,
        targetLanguage: targetLanguage,
        confidence: detection.confidence,
      };
    } catch (error) {
      console.error('Translation error:', error);
      return {
        translatedText: text,
        originalLanguage: 'unknown',
        targetLanguage: targetLanguage,
        error: error.message,
      };
    }
  }

  // Simple fallback language detection
  simpleLanguageDetection(text) {
    // Basic heuristics for common languages
    const spanishWords = ['el', 'la', 'es', 'qué', 'cómo', 'por', 'con'];
    const frenchWords = ['le', 'la', 'les', 'est', 'et', 'à', 'de'];
    const germanWords = ['der', 'die', 'das', 'ist', 'und', 'mit', 'auf'];

    const lowerText = text.toLowerCase();

    if (spanishWords.some((word) => lowerText.includes(word))) {
      return { language: 'es', confidence: 0.7 };
    }
    if (frenchWords.some((word) => lowerText.includes(word))) {
      return { language: 'fr', confidence: 0.7 };
    }
    if (germanWords.some((word) => lowerText.includes(word))) {
      return { language: 'de', confidence: 0.7 };
    }

    return { language: 'en', confidence: 0.8 }; // Default to English
  }

  // Get supported languages
  async getSupportedLanguages() {
    try {
      if (!translateClient) {
        return ['en', 'es', 'fr', 'de', 'it', 'pt', 'ru', 'ja', 'ko', 'zh'];
      }

      const [languages] = await translateClient.getLanguages();
      return languages.map((lang) => lang.code);
    } catch (error) {
      console.error('Get languages error:', error);
      return ['en'];
    }
  }
}

module.exports = new LanguageTranslator();
