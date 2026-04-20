import React, { useState, useRef, useEffect } from 'react';
import { mlService } from '../services/mockData';

const QuerySection = () => {
  const [query, setQuery] = useState('');
  const [selectedLanguage, setSelectedLanguage] = useState('en');
  const [isProcessing, setIsProcessing] = useState(false);
  const [results, setResults] = useState([]);
  const [queryHistory, setQueryHistory] = useState([]);
  const [imageFile, setImageFile] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);
  const [isGeminiMode, setIsGeminiMode] = useState(true);

  const fileInputRef = useRef(null);

  const supportedLanguages = [
    { code: 'en', name: 'English' },
    { code: 'hi', name: 'Hindi' },
    { code: 'es', name: 'Spanish' },
    { code: 'fr', name: 'French' },
    { code: 'de', name: 'German' },
    { code: 'zh', name: 'Chinese' },
    { code: 'ar', name: 'Arabic' },
    { code: 'ja', name: 'Japanese' },
  ];

  const quickQueries = [
    'Design a wooden chair with modern style',
    'What materials do I need to build a bookshelf?',
    'How many screws are needed for a cabinet?',
    'Current market price of plywood in India',
    'Design a custom furniture piece',
    'Material cost calculation for wardrobe',
  ];

  const handleImageUpload = (event) => {
    const file = event.target.files[0];
    if (file && file.type.startsWith('image/')) {
      setImageFile(file);
      const reader = new FileReader();
      reader.onload = (e) => setImagePreview(e.target.result);
      reader.readAsDataURL(file);
    }
  };

  const removeImage = () => {
    setImageFile(null);
    setImagePreview(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const processQuery = async () => {
    if (!query.trim() && !imageFile) return;

    setIsProcessing(true);
    const currentQuery = query;
    const currentImage = imageFile;

    try {
      let response;

      if (isGeminiMode) {
        // Use Gemini for design and detailed queries
        response = await mlService.generateGeminiResponse(currentQuery, currentImage);
      } else {
        // Use regular semantic search
        response = await mlService.semanticSearch(currentQuery);
      }

      if (response.success) {
        const result = {
          id: Date.now(),
          query: currentQuery,
          image: imagePreview,
          response: response.response || response.results,
          timestamp: new Date(),
          language: selectedLanguage,
          type: isGeminiMode ? 'gemini' : 'search',
        };

        setResults((prev) => [result, ...prev]);
        setQueryHistory((prev) => [currentQuery, ...prev.slice(0, 9)]); // Keep last 10 queries
      } else {
        const errorResult = {
          id: Date.now(),
          query: currentQuery,
          response: "Sorry, I couldn't process your query. Please try again.",
          timestamp: new Date(),
          language: selectedLanguage,
          type: 'error',
        };
        setResults((prev) => [errorResult, ...prev]);
      }
    } catch (error) {
      console.error('Query processing error:', error);
      const errorResult = {
        id: Date.now(),
        query: currentQuery,
        response: 'An error occurred while processing your query. Please try again.',
        timestamp: new Date(),
        language: selectedLanguage,
        type: 'error',
      };
      setResults((prev) => [errorResult, ...prev]);
    } finally {
      setIsProcessing(false);
      setQuery('');
      removeImage();
    }
  };

  const handleQuickQuery = (quickQuery) => {
    setQuery(quickQuery);
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      processQuery();
    }
  };

  const formatResponse = (response) => {
    if (typeof response === 'string') {
      return response.split('\n').map((line, index) => (
        <span key={index}>
          {line}
          {index < response.split('\n').length - 1 && <br />}
        </span>
      ));
    }

    if (Array.isArray(response)) {
      return response.map((item, index) => (
        <div key={index} className="mb-4 p-3 bg-gray-50 rounded-lg">
          <h4 className="font-medium text-gray-900">{item.title || item.metadata?.title}</h4>
          <p className="text-sm text-gray-600 mt-1">{item.text || item.metadata?.solution}</p>
          {item.confidence && (
            <span className="text-xs text-gray-500">Confidence: {(item.confidence * 100).toFixed(1)}%</span>
          )}
        </div>
      ));
    }

    return JSON.stringify(response, null, 2);
  };

  const getResultTypeIcon = (type) => {
    switch (type) {
      case 'gemini':
        return '🤖';
      case 'search':
        return '🔍';
      case 'error':
        return '❌';
      default:
        return '💡';
    }
  };

  const getResultTypeColor = (type) => {
    switch (type) {
      case 'gemini':
        return 'border-purple-200 bg-purple-50';
      case 'search':
        return 'border-blue-200 bg-blue-50';
      case 'error':
        return 'border-red-200 bg-red-50';
      default:
        return 'border-gray-200 bg-gray-50';
    }
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Query Section</h1>
        <p className="text-gray-600">
          Ask design questions, get material estimates, and receive detailed project guidance with AI assistance
        </p>
      </div>

      {/* Query Input */}
      <div className="bg-white shadow rounded-lg p-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-medium text-gray-900">Ask Your Query</h2>
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2">
              <span className="text-sm text-gray-600">AI Mode:</span>
              <button
                onClick={() => setIsGeminiMode(!isGeminiMode)}
                className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                  isGeminiMode ? 'bg-purple-500' : 'bg-blue-500'
                }`}
              >
                <span
                  className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                    isGeminiMode ? 'translate-x-6' : 'translate-x-1'
                  }`}
                />
              </button>
              <span className="text-sm font-medium">{isGeminiMode ? 'Gemini AI' : 'Search'}</span>
            </div>

            <select
              value={selectedLanguage}
              onChange={(e) => setSelectedLanguage(e.target.value)}
              className="border border-gray-300 rounded-md px-3 py-1 text-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
            >
              {supportedLanguages.map((lang) => (
                <option key={lang.code} value={lang.code}>
                  {lang.name}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Image Preview */}
        {imagePreview && (
          <div className="mb-4 p-4 bg-gray-50 rounded-lg border border-gray-200">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <img
                  src={imagePreview}
                  alt="Query image"
                  className="w-16 h-16 object-cover rounded-lg border border-gray-300"
                />
                <div>
                  <p className="text-sm font-medium text-gray-700">{imageFile?.name}</p>
                  <p className="text-xs text-gray-500">
                    {(imageFile?.size / 1024 / 1024).toFixed(2)} MB • Will be analyzed with your query
                  </p>
                </div>
              </div>
              <button onClick={removeImage} className="text-red-500 hover:text-red-700 p-1">
                ✕
              </button>
            </div>
          </div>
        )}

        <div className="space-y-4">
          <textarea
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="Describe your design project, ask about materials, costs, or any technical question..."
            className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 resize-none"
            rows="4"
            disabled={isProcessing}
          />

          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <button
                onClick={() => fileInputRef.current?.click()}
                className="flex items-center space-x-2 text-gray-600 hover:text-gray-800 transition-colors"
              >
                <span>📷</span>
                <span className="text-sm">Add Image</span>
              </button>
              <input ref={fileInputRef} type="file" accept="image/*" onChange={handleImageUpload} className="hidden" />

              <span className="text-sm text-gray-500">
                Language: {supportedLanguages.find((l) => l.code === selectedLanguage)?.name}
              </span>
            </div>

            <button
              onClick={processQuery}
              disabled={(!query.trim() && !imageFile) || isProcessing}
              className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-6 py-2 rounded-lg hover:from-blue-700 hover:to-purple-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all transform hover:scale-105 disabled:hover:scale-100 font-medium flex items-center space-x-2"
            >
              {isProcessing ? (
                <>
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                  <span>Processing...</span>
                </>
              ) : (
                <>
                  <span>{isGeminiMode ? '🚀' : '🔍'}</span>
                  <span>{isGeminiMode ? 'Get AI Response' : 'Search'}</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Quick Queries */}
        <div className="mt-6">
          <h3 className="text-sm font-medium text-gray-700 mb-3">Quick Design Queries</h3>
          <div className="flex flex-wrap gap-2">
            {quickQueries.map((quickQuery, index) => (
              <button
                key={index}
                onClick={() => handleQuickQuery(quickQuery)}
                className="bg-gray-100 hover:bg-gray-200 text-gray-700 text-sm px-3 py-2 rounded-full transition-colors"
              >
                {quickQuery}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Query History */}
      {queryHistory.length > 0 && (
        <div className="bg-white shadow rounded-lg p-6">
          <h2 className="text-lg font-medium text-gray-900 mb-4">Recent Queries</h2>
          <div className="flex flex-wrap gap-2">
            {queryHistory.slice(0, 5).map((historyQuery, index) => (
              <button
                key={index}
                onClick={() => setQuery(historyQuery)}
                className="bg-blue-50 hover:bg-blue-100 text-blue-700 text-sm px-3 py-2 rounded-full transition-colors"
              >
                {historyQuery.length > 30 ? `${historyQuery.substring(0, 30)}...` : historyQuery}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Results */}
      {results.length > 0 && (
        <div className="space-y-4">
          <h2 className="text-xl font-bold text-gray-900">Query Results</h2>

          {results.map((result) => (
            <div key={result.id} className={`border rounded-lg p-6 ${getResultTypeColor(result.type)}`}>
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center space-x-3">
                  <span className="text-2xl">{getResultTypeIcon(result.type)}</span>
                  <div>
                    <h3 className="font-medium text-gray-900">
                      {result.type === 'gemini'
                        ? 'AI Design Assistant'
                        : result.type === 'search'
                          ? 'Knowledge Base Search'
                          : 'Error'}
                    </h3>
                    <p className="text-sm text-gray-600">
                      {result.timestamp.toLocaleString()}
                      {result.language !== 'en' && ` • ${result.language.toUpperCase()}`}
                    </p>
                  </div>
                </div>
              </div>

              {/* Query */}
              <div className="mb-4">
                <h4 className="text-sm font-medium text-gray-700 mb-2">Your Query:</h4>
                <div className="bg-white p-3 rounded border">
                  {result.image && (
                    <img
                      src={result.image}
                      alt="Query image"
                      className="w-20 h-20 object-cover rounded mb-2 border border-gray-300"
                    />
                  )}
                  <p className="text-gray-900">{result.query}</p>
                </div>
              </div>

              {/* Response */}
              <div>
                <h4 className="text-sm font-medium text-gray-700 mb-2">Response:</h4>
                <div className="bg-white p-4 rounded border text-gray-900">
                  {result.type === 'error' ? (
                    <div className="text-red-600">{result.response}</div>
                  ) : (
                    <div className="prose prose-sm max-w-none">{formatResponse(result.response)}</div>
                  )}
                </div>
              </div>

              {/* Action Buttons */}
              {result.type !== 'error' && (
                <div className="mt-4 flex space-x-3">
                  <button
                    className="text-blue-600 hover:text-blue-800 text-sm font-medium"
                    onClick={() => navigator.clipboard.writeText(result.response)}
                  >
                    📋 Copy Response
                  </button>
                  <button
                    className="text-green-600 hover:text-green-800 text-sm font-medium"
                    onClick={() => setQuery(`Follow up on: ${result.query}`)}
                  >
                    🔄 Follow Up
                  </button>
                  <button
                    className="text-purple-600 hover:text-purple-800 text-sm font-medium"
                    onClick={() => alert('Save feature coming soon!')}
                  >
                    💾 Save Result
                  </button>
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      {/* Help Section */}
      <div className="bg-white shadow rounded-lg p-6">
        <h2 className="text-lg font-medium text-gray-900 mb-4">How to Use Query Section</h2>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="space-y-3">
            <div className="flex items-start space-x-3">
              <span className="text-blue-500 text-xl">🎨</span>
              <div>
                <h3 className="font-medium text-gray-900">Design Queries</h3>
                <p className="text-sm text-gray-600">
                  Ask about furniture design, material requirements, and construction details
                </p>
              </div>
            </div>
            <div className="flex items-start space-x-3">
              <span className="text-green-500 text-xl">💰</span>
              <div>
                <h3 className="font-medium text-gray-900">Cost Estimation</h3>
                <p className="text-sm text-gray-600">Get current market prices and material cost calculations</p>
              </div>
            </div>
          </div>
          <div className="space-y-3">
            <div className="flex items-start space-x-3">
              <span className="text-purple-500 text-xl">📷</span>
              <div>
                <h3 className="font-medium text-gray-900">Image Analysis</h3>
                <p className="text-sm text-gray-600">Upload images for analysis and design inspiration</p>
              </div>
            </div>
            <div className="flex items-start space-x-3">
              <span className="text-orange-500 text-xl">🌐</span>
              <div>
                <h3 className="font-medium text-gray-900">Multilingual</h3>
                <p className="text-sm text-gray-600">Ask questions in your preferred language</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default QuerySection;
