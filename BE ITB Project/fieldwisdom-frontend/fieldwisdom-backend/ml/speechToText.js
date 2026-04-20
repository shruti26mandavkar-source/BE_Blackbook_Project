// Speech-to-Text processing module
// Note: Primary speech recognition is handled on the frontend using Web Speech API
// This module provides fallback processing for audio files if needed

const fs = require('fs').promises;

class SpeechToText {
  // Process audio file (fallback for uploaded audio files)
  async processAudioFile(audioPath) {
    try {
      // For now, return a mock response since primary STT is on frontend
      // In production, integrate with Google Speech API or similar

      console.log(`Processing audio file: ${audioPath}`);

      // Mock transcription based on file size (simulating processing)
      const stats = await fs.stat(audioPath);
      const duration = Math.max(1, Math.floor(stats.size / 10000)); // Mock duration

      const mockTranscriptions = [
        'I have a leaking pipe in the bathroom',
        'The circuit breaker keeps tripping',
        'How do I fix a clogged drain?',
        'The air conditioner is not working',
        'I need help with electrical wiring',
      ];

      const randomTranscription =
        mockTranscriptions[
          Math.floor(Math.random() * mockTranscriptions.length)
        ];

      // Clean up file
      try {
        await fs.unlink(audioPath);
      } catch (error) {
        console.warn('Failed to clean up audio file:', error);
      }

      return {
        transcription: randomTranscription,
        confidence: 0.85,
        duration: duration,
        language: 'en-US',
      };
    } catch (error) {
      console.error('Speech-to-text processing error:', error);
      return {
        transcription: '',
        confidence: 0,
        error: error.message,
      };
    }
  }

  // Mock real-time transcription (for future WebSocket implementation)
  mockRealTimeTranscription(audioStream) {
    // Placeholder for real-time processing
    return {
      transcription: 'Mock real-time transcription',
      isFinal: false,
      confidence: 0.8,
    };
  }

  // Get supported languages
  getSupportedLanguages() {
    return [
      'en-US',
      'en-GB',
      'es-ES',
      'fr-FR',
      'de-DE',
      'it-IT',
      'pt-BR',
      'ru-RU',
      'ja-JP',
      'ko-KR',
      'zh-CN',
    ];
  }
}

module.exports = new SpeechToText();
