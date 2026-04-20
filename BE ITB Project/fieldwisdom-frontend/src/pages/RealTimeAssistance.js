import React, { useState, useEffect, useRef } from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '../components/ui/Card';
import Button from '../components/ui/Button';
import Input from '../components/ui/Input';
import { appStorage } from '../services/localStorage';
import { mlService, mockAPI, technicalCases } from '../services/mockData';
import { useLanguage } from '../context/LanguageContext';

const RealTimeAssistance = () => {
  const { language, translate } = useLanguage();
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState([]);
  const [isSearching, setIsSearching] = useState(false);
  const [selectedCase, setSelectedCase] = useState(null);
  const [recentSearches, setRecentSearches] = useState([]);
  const [searchHistory, setSearchHistory] = useState([]);
  const [feedbackGiven, setFeedbackGiven] = useState(new Set());
  const [filters, setFilters] = useState({
    category: '',
    confidence: 0.5,
    sortBy: 'relevance',
  });
  const [showAdvancedFilters, setShowAdvancedFilters] = useState(false);
  const searchInputRef = useRef(null);

  // Load recent searches
  useEffect(() => {
    setRecentSearches(appStorage.getRecentSearches());
    const savedHistory = JSON.parse(localStorage.getItem('searchHistory') || '[]');
    setSearchHistory(savedHistory);
  }, []);

  // Save search history
  const saveToHistory = (query, results) => {
    const newEntry = {
      query,
      timestamp: new Date().toISOString(),
      resultCount: results.length,
      results: results.slice(0, 3).map((r) => r.metadata?.title),
    };
    const updatedHistory = [newEntry, ...searchHistory.filter((h) => h.query !== query)].slice(0, 10);
    setSearchHistory(updatedHistory);
    localStorage.setItem('searchHistory', JSON.stringify(updatedHistory));
  };

  const handleSearch = async (e) => {
    if (e) e.preventDefault();
    if (searchQuery.trim()) {
      setIsSearching(true);
      setSelectedCase(null);

      const updatedSearches = appStorage.addRecentSearch(searchQuery);
      setRecentSearches(updatedSearches);

      try {
        const results = await mlService.semanticSearch(searchQuery);
        const filteredResults = applyFilters(results.results || []);
        setSearchResults(filteredResults);
        saveToHistory(searchQuery, filteredResults);
      } catch (error) {
        console.error('Search error:', error);
        const results = technicalCases.filter(
          (item) => 
            item.problem_statement.toLowerCase().includes(searchQuery.toLowerCase()) ||
            item.solution.toLowerCase().includes(searchQuery.toLowerCase()) ||
            item.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()))
        );
        const formattedResults = results.map((item, index) => ({
          documentId: item.id.toString(),
          score: 0.9 - index * 0.1,
          text: item.description,
          metadata: {
            title: item.title,
            category: item.category,
            solution: item.solution,
            tools: item.tools,
            safety: item.safety,
            steps: item.solution?.split('\n') || [],
          },
          similarity: 0.8 - index * 0.1,
          adjustedScore: 0.9 - index * 0.1,
          weight: 1.0,
          confidence: 0.85,
        }));
        const filteredResults = applyFilters(formattedResults);
        setSearchResults(filteredResults);
        saveToHistory(searchQuery, filteredResults);
      } finally {
        setIsSearching(false);
      }
    }
  };

  const applyFilters = (results) => {
    let filtered = [...results];
    if (filters.category) {
      filtered = filtered.filter(
        (result) => result.metadata?.category?.toLowerCase() === filters.category.toLowerCase()
      );
    }
    filtered = filtered.filter((result) => result.confidence >= filters.confidence);
    switch (filters.sortBy) {
      case 'confidence':
        filtered.sort((a, b) => b.confidence - a.confidence);
        break;
      case 'relevance':
        filtered.sort((a, b) => b.adjustedScore - a.adjustedScore);
        break;
      default:
        filtered.sort((a, b) => b.adjustedScore - a.adjustedScore);
    }
    return filtered;
  };

  const handleRecentSearchClick = (searchTerm) => {
    setSearchQuery(searchTerm);
    setTimeout(() => handleSearch(), 100);
  };

  const clearRecentSearches = () => {
    appStorage.clearRecentSearches();
    setRecentSearches([]);
  };

  const viewCaseDetails = (caseItem) => {
    setSelectedCase(caseItem);
  };

  const backToResults = () => {
    setSelectedCase(null);
  };

  const handleFeedback = async (solutionId, wasHelpful) => {
    try {
      await mlService.recordFeedback(solutionId, searchQuery, wasHelpful);
      setFeedbackGiven((prev) => new Set([...prev, solutionId]));
      setSearchResults((prev) =>
        prev.map((result) =>
          result.documentId === solutionId
            ? { ...result, weight: wasHelpful ? result.weight * 1.2 : result.weight * 0.8 }
            : result
        )
      );
    } catch (error) {
      console.error('Feedback error:', error);
    }
  };

  const quickActions = [
    { icon: '💧', label: 'Water Leak', query: 'water leaking pipe repair' },
    { icon: '⚡', label: 'Electrical', query: 'electrical outlet not working' },
    { icon: '❄️', label: 'HVAC Issue', query: 'AC not cooling properly' },
    { icon: '🛠️', label: 'Tools', query: 'required tools for repair' },
    { icon: '⚠️', label: 'Safety', query: 'safety precautions emergency' },
    { icon: '🔧', label: 'General Repair', query: 'basic home repair guide' },
  ];

  // Enhanced Solution Display with detailed explanation
  const renderCaseDetails = () => {
    if (!selectedCase) return null;

    return (
      <div className="bg-white shadow-2xl rounded-xl p-8 animate-fade-in">
        {/* Back Button */}
        <button
          onClick={backToResults}
          className="flex items-center text-blue-600 hover:text-blue-800 mb-6 transition-colors font-medium"
        >
          <span className="mr-2 text-xl">←</span> Back to all solutions
        </button>

        {/* Header Section */}
        <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-2xl p-6 mb-8">
          <div className="flex flex-col lg:flex-row lg:justify-between lg:items-start gap-4">
            <div className="flex-1">
              <h2 className="text-3xl font-bold text-gray-900 mb-3">{selectedCase.metadata?.title || 'Solution Details'}</h2>
              <p className="text-gray-600 text-lg leading-relaxed">{selectedCase.text}</p>
            </div>
            <div className="flex flex-wrap gap-3">
              <span className="bg-green-100 text-green-800 px-4 py-2 rounded-full text-sm font-semibold capitalize">
                {selectedCase.metadata?.category || 'General'}
              </span>
              <span className="bg-blue-100 text-blue-800 px-4 py-2 rounded-full text-sm font-bold">
                Confidence: {(selectedCase.confidence * 100).toFixed(0)}%
              </span>
            </div>
          </div>
        </div>

        {/* User's Question Display */}
        <div className="bg-gradient-to-r from-amber-50 to-orange-50 border-l-4 border-amber-500 rounded-r-xl p-6 mb-8">
          <div className="flex items-start">
            <div className="bg-amber-500 text-white p-3 rounded-full mr-4">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <div className="flex-1">
              <p className="text-sm text-amber-700 font-semibold mb-1">Your Question:</p>
              <p className="text-gray-800 text-lg font-medium">"{searchQuery}"</p>
            </div>
          </div>
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Solution Steps - Takes 2 columns */}
          <div className="lg:col-span-2">
            <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-2xl p-6 border border-blue-100">
              <div className="flex items-center space-x-3 mb-6">
                <div className="bg-blue-500 text-white p-2 rounded-lg">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
                  </svg>
                </div>
                <h3 className="text-2xl font-bold text-gray-900">Step-by-Step Solution</h3>
              </div>
              
              {selectedCase.metadata?.steps && selectedCase.metadata.steps.length > 0 ? (
                <div className="space-y-4">
                  {selectedCase.metadata.steps.map((step, index) => (
                    <div key={index} className="flex items-start group">
                      <div className="bg-gradient-to-r from-blue-500 to-purple-500 text-white rounded-full w-10 h-10 flex items-center justify-center text-lg font-bold mr-4 mt-1 flex-shrink-0 shadow-lg group-hover:scale-110 transition-transform duration-300">
                        {index + 1}
                      </div>
                      <div className="flex-1 bg-white/60 rounded-xl p-4 group-hover:bg-white transition-colors">
                        <p className="text-gray-800 leading-relaxed text-lg">{step}</p>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-8">
                  <div className="text-5xl mb-4">📋</div>
                  <p className="text-gray-500 text-lg">No detailed steps available for this issue</p>
                  <p className="text-gray-400 mt-2">Contact an expert for personalized guidance</p>
                </div>
              )}
            </div>

            {/* Additional Explanation */}
            {selectedCase.metadata?.solution && (
              <div className="mt-6 bg-gradient-to-br from-green-50 to-emerald-50 rounded-2xl p-6 border border-green-100">
                <div className="flex items-center space-x-3 mb-4">
                  <div className="bg-green-500 text-white p-2 rounded-lg">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <h3 className="text-xl font-bold text-gray-900">Additional Information</h3>
                </div>
                <p className="text-gray-700 leading-relaxed text-lg">{selectedCase.metadata.solution}</p>
              </div>
            )}
          </div>

          {/* Sidebar - Tools & Safety */}
          <div className="space-y-6">
            {/* Tools Required */}
            <div className="bg-gradient-to-br from-orange-50 to-amber-50 rounded-2xl p-6 border border-orange-100">
              <div className="flex items-center space-x-3 mb-4">
                <div className="bg-orange-500 text-white p-2 rounded-lg">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold text-gray-900">Tools Required</h3>
              </div>
              {selectedCase.metadata?.tools ? (
                <div className="flex flex-wrap gap-2">
                  {selectedCase.metadata.tools.split(',').map((tool, index) => (
                    <span
                      key={index}
                      className="bg-gradient-to-r from-orange-200 to-amber-200 text-orange-800 px-4 py-2 rounded-full text-sm font-semibold border border-orange-300/50"
                    >
                      {tool.trim()}
                    </span>
                  ))}
                </div>
              ) : (
                <p className="text-gray-500 italic">No specific tools listed</p>
              )}
            </div>

            {/* Safety Precautions */}
            <div className="bg-gradient-to-br from-red-50 to-pink-50 rounded-2xl p-6 border border-red-100">
              <div className="flex items-center space-x-3 mb-4">
                <div className="bg-red-500 text-white p-2 rounded-lg">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold text-gray-900">Safety Precautions</h3>
              </div>
              {selectedCase.metadata?.safety ? (
                <ul className="space-y-3">
                  {selectedCase.metadata.safety.split(',').map((precaution, index) => (
                    <li key={index} className="flex items-start">
                      <span className="text-red-500 mr-2 mt-1">⚠️</span>
                      <span className="text-red-800 leading-relaxed">{precaution.trim()}</span>
                    </li>
                  ))}
                </ul>
              ) : (
                <div className="text-center py-4">
                  <p className="text-red-600 font-medium">⚠️ Always follow general safety protocols</p>
                  <p className="text-red-500 text-sm mt-1">Wear appropriate PPE and turn off power/water before starting</p>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Feedback Section */}
        <div className="mt-8 pt-6 border-t-2 border-gray-200">
          <h3 className="text-xl font-semibold text-gray-900 mb-4">Was this solution helpful?</h3>
          <div className="flex flex-col sm:flex-row gap-4">
            <button
              onClick={() => handleFeedback(selectedCase.documentId, true)}
              disabled={feedbackGiven.has(selectedCase.documentId)}
              className="flex-1 bg-green-500 text-white py-4 px-6 rounded-xl hover:bg-green-600 disabled:bg-green-300 disabled:cursor-not-allowed transition-all duration-300 flex items-center justify-center text-lg font-semibold"
            >
              <span className="mr-2 text-2xl">👍</span> Yes, this helped me
            </button>
            <button
              onClick={() => handleFeedback(selectedCase.documentId, false)}
              disabled={feedbackGiven.has(selectedCase.documentId)}
              className="flex-1 bg-red-500 text-white py-4 px-6 rounded-xl hover:bg-red-600 disabled:bg-red-300 disabled:cursor-not-allowed transition-all duration-300 flex items-center justify-center text-lg font-semibold"
            >
              <span className="mr-2 text-2xl">👎</span> Need more help
            </button>
          </div>
          {feedbackGiven.has(selectedCase.documentId) && (
            <p className="text-green-600 text-center mt-4 font-medium text-lg">Thank you for your feedback! 🌟</p>
          )}
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-100 via-blue-50 to-indigo-100">
      {/* Hero Section */}
      <div className="relative overflow-hidden bg-gradient-to-br from-slate-900 via-blue-900 to-indigo-900 pb-32">
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-500/20 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-purple-500/20 rounded-full blur-3xl"></div>
        <div className="relative max-w-7xl mx-auto px-4 py-16 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-5xl md:text-6xl font-extrabold text-white mb-4">
              Real-Time
              <span className="block bg-gradient-to-r from-amber-300 via-yellow-300 to-orange-300 bg-clip-text text-transparent">
                AI Assistance
              </span>
            </h1>
            <p className="text-xl text-slate-300 max-w-2xl mx-auto">
              Describe your technical issue and get instant expert solutions with step-by-step guidance
            </p>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-20 relative z-10 pb-12">
        {/* Search Section - Prominent and Visible */}
        <div className="bg-white/95 backdrop-blur-lg shadow-3xl rounded-3xl p-8 border-2 border-blue-100">
          <div className="text-center mb-6">
            <h2 className="text-2xl font-bold text-gray-900">Describe Your Issue</h2>
            <p className="text-gray-600">Be specific for better results</p>
          </div>
          
          <form onSubmit={handleSearch} className="space-y-6">
            <div className="relative">
              <div className="flex flex-col md:flex-row gap-4">
                <div className="flex-1 relative">
                  <div className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                    </svg>
                  </div>
                  <input
                    ref={searchInputRef}
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="e.g., water heater leaking from bottom, circuit breaker keeps tripping..."
                    className="w-full border-2 border-gray-200 rounded-xl pl-12 pr-4 py-4 text-lg focus:ring-4 focus:ring-blue-500/20 focus:border-blue-500 transition-all duration-300 bg-gray-50"
                    disabled={isSearching}
                  />
                </div>
                <button
                  type="submit"
                  disabled={isSearching || !searchQuery.trim()}
                  className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-8 py-4 rounded-xl hover:from-blue-700 hover:to-purple-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300 font-bold text-lg shadow-lg hover:shadow-xl"
                >
                  {isSearching ? (
                    <span className="flex items-center">
                      <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                      </svg>
                      Searching...
                    </span>
                  ) : (
                    'Get Solution'
                  )}
                </button>
              </div>
            </div>

            {/* User Input Preview - Always Visible */}
            {searchQuery && (
              <div className="bg-gradient-to-r from-amber-50 to-orange-50 border-l-4 border-amber-500 rounded-lg p-4">
                <p className="text-sm text-amber-700 font-medium mb-1">Your question:</p>
                <p className="text-gray-800 font-medium text-lg">"{searchQuery}"</p>
              </div>
            )}

            {/* Advanced Filters Toggle */}
            <div className="flex justify-between items-center">
              <button
                type="button"
                onClick={() => setShowAdvancedFilters(!showAdvancedFilters)}
                className="text-blue-600 hover:text-blue-800 font-medium flex items-center"
              >
                <span className="mr-1">⚙️</span>
                {showAdvancedFilters ? 'Hide Filters' : 'Show Filters'}
              </button>
              {searchHistory.length > 0 && (
                <div className="text-sm text-gray-500">{searchHistory.length} searches today</div>
              )}
            </div>

            {/* Advanced Filters */}
            {showAdvancedFilters && (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 p-4 bg-gray-50 rounded-lg">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Category</label>
                  <select
                    value={filters.category}
                    onChange={(e) => setFilters((prev) => ({ ...prev, category: e.target.value }))}
                    className="w-full border border-gray-300 rounded-lg px-3 py-2"
                  >
                    <option value="">All Categories</option>
                    <option value="plumbing">Plumbing</option>
                    <option value="electrical">Electrical</option>
                    <option value="hvac">HVAC</option>
                    <option value="structural">Structural</option>
                    <option value="appliance">Appliance</option>
                    <option value="safety">Safety</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Min Confidence: {(filters.confidence * 100).toFixed(0)}%
                  </label>
                  <input
                    type="range"
                    min="0.1"
                    max="1"
                    step="0.1"
                    value={filters.confidence}
                    onChange={(e) => setFilters((prev) => ({ ...prev, confidence: parseFloat(e.target.value) }))}
                    className="w-full"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Sort By</label>
                  <select
                    value={filters.sortBy}
                    onChange={(e) => setFilters((prev) => ({ ...prev, sortBy: e.target.value }))}
                    className="w-full border border-gray-300 rounded-lg px-3 py-2"
                  >
                    <option value="relevance">Relevance</option>
                    <option value="confidence">Confidence</option>
                  </select>
                </div>
              </div>
            )}
          </form>
        </div>

        {/* Quick Actions */}
        <div className="mt-8 bg-white/90 backdrop-blur-sm shadow-xl rounded-2xl p-6">
          <div className="text-center mb-4">
            <h3 className="text-lg font-bold text-gray-900">Quick Solutions</h3>
            <p className="text-gray-600 text-sm">Click for instant help</p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
            {quickActions.map((action, index) => (
              <button
                key={index}
                onClick={() => handleRecentSearchClick(action.query)}
                className="bg-gradient-to-br from-blue-50 to-purple-50 border border-blue-200 rounded-xl p-4 hover:shadow-lg hover:border-blue-300 transition-all text-center"
              >
                <div className="text-2xl mb-1">{action.icon}</div>
                <div className="text-sm font-medium text-gray-700">{action.label}</div>
              </button>
            ))}
          </div>
        </div>

        {/* Results Section */}
        <div className="mt-8">
          {selectedCase ? (
            renderCaseDetails()
          ) : (
            <>
              {/* Loading */}
              {isSearching && (
                <div className="bg-white shadow-lg rounded-xl p-12 text-center">
                  <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-blue-500 mx-auto mb-4"></div>
                  <p className="text-lg font-medium text-gray-700">Finding the best solution...</p>
                  <p className="text-gray-500">Analyzing your question with AI</p>
                </div>
              )}

              {/* Results */}
              {!isSearching && searchResults.length > 0 && (
                <div className="bg-white shadow-2xl rounded-2xl p-8">
                  <div className="flex justify-between items-center mb-6">
                    <h3 className="text-2xl font-bold text-gray-900">
                      Found {searchResults.length} Solution{searchResults.length !== 1 ? 's' : ''}
                    </h3>
                    <span className="text-gray-500">Click to view details</span>
                  </div>
                  <div className="space-y-4">
                    {searchResults.map((result, index) => (
                      <div
                        key={index}
                        onClick={() => viewCaseDetails(result)}
                        className="border-2 border-gray-100 rounded-xl p-6 hover:border-blue-300 hover:shadow-lg transition-all cursor-pointer bg-gradient-to-r from-white to-gray-50"
                      >
                        <div className="flex justify-between items-start">
                          <div className="flex-1">
                            <h4 className="text-xl font-bold text-gray-900 mb-2">{result.metadata?.title || 'Solution'}</h4>
                            <p className="text-gray-600">{result.text}</p>
                          </div>
                          <div className="ml-4 flex flex-col items-end gap-2">
                            <span className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm font-medium capitalize">
                              {result.metadata?.category || 'General'}
                            </span>
                            <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-bold">
                              {(result.confidence * 100).toFixed(0)}% match
                            </span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* No Results */}
              {!isSearching && searchQuery && searchResults.length === 0 && (
                <div className="bg-white shadow-lg rounded-xl p-8 text-center">
                  <div className="text-5xl mb-4">🔍</div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">No solutions found</h3>
                  <p className="text-gray-600">Try different keywords or browse quick solutions above</p>
                </div>
              )}

              {/* Recent Searches */}
              {!isSearching && !searchQuery && recentSearches.length > 0 && (
                <div className="bg-white shadow-lg rounded-xl p-6">
                  <div className="flex justify-between items-center mb-4">
                    <h3 className="text-lg font-semibold text-gray-900">Recent Searches</h3>
                    <button onClick={clearRecentSearches} className="text-sm text-gray-500 hover:text-gray-700">
                      Clear All
                    </button>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {recentSearches.map((search, index) => (
                      <button
                        key={index}
                        onClick={() => handleRecentSearchClick(search)}
                        className="bg-blue-100 text-blue-700 px-4 py-2 rounded-full hover:bg-blue-200 transition-colors"
                      >
                        {search}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default RealTimeAssistance;
