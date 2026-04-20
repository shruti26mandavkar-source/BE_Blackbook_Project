import React, { useState } from 'react';
import Button from '../components/ui/Button';
import Navbar from '../components/Navbar';
import Sidebar from '../components/Sidebar';

const KnowledgeSearch = ({ userRole, setIsLoggedIn }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [searchType, setSearchType] = useState('text');
  const [searchResults, setSearchResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [selectedResult, setSelectedResult] = useState(null);

  const handleSearch = async () => {
    if (!searchQuery.trim()) return;

    setLoading(true);
    try {
      console.log('Searching for:', searchQuery, 'type:', searchType);

      const mockResults = [
        {
          id: 1,
          title: 'Motor Bearing Replacement Procedure',
          content: '1. Disconnect power supply. 2. Remove bearing housing. 3. Extract old bearing using bearing puller. 4. Clean housing thoroughly. 5. Install new bearing with proper lubrication.',
          relevance: 0.95,
          domain: 'Mechanical',
          author: 'Rahul Sharma (Expert Technician)',
          lastUpdated: '2024-01-10',
          tags: ['motor', 'bearing', 'replacement', 'mechanical'],
        },
        {
          id: 2,
          title: 'Electrical Panel Troubleshooting',
          content: 'Check circuit breakers first. Look for tripped breakers or blown fuses. Test voltage at main panel. Inspect wiring connections for loose terminals.',
          relevance: 0.87,
          domain: 'Electrical',
          author: 'Priya Patel (Senior Technician)',
          lastUpdated: '2024-01-08',
          tags: ['electrical', 'panel', 'troubleshooting', 'circuit'],
        },
      ];
      setSearchResults(mockResults);
    } catch (error) {
      console.error('Search failed:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleVoiceSearch = () => {
    alert('Voice search feature coming soon!');
  };

  const handleImageSearch = () => {
    alert('Image search feature coming soon!');
  };

  const handleBookmark = (resultId) => {
    console.log('Bookmark result:', resultId);
    alert('Bookmarked!');
  };

  const handleFeedback = (resultId, rating) => {
    console.log('Feedback for result:', resultId, 'rating:', rating);
    alert(`Thank you for your ${rating} feedback!`);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-black">
      <Navbar setIsLoggedIn={setIsLoggedIn} userRole={userRole} />
      
      <div className="flex">
        <div className="fixed left-0 top-16 h-[calc(100vh-4rem)] w-64">
          <Sidebar userRole={userRole} />
        </div>

        <div className="flex-1 ml-64 p-8 pt-24 space-y-8 animate-fade-in">
          <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-violet-600/20 via-purple-600/20 to-pink-600/20 backdrop-blur-md border border-white/10 p-8">
            <div className="absolute top-0 right-0 w-64 h-64 bg-violet-500/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
            <div className="absolute bottom-0 left-0 w-48 h-48 bg-pink-500/10 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2" />
            <div className="relative z-10">
              <h1 className="text-4xl font-bold text-white">
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-400 to-pink-400">Knowledge</span> Search
              </h1>
              <p className="text-gray-300 mt-2">Find solutions using AI-powered semantic search</p>
            </div>
          </div>

          <div className="relative overflow-hidden rounded-xl bg-white/5 backdrop-blur-md border border-white/10 p-6">
            <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-blue-500/20 to-cyan-500/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
            <div className="relative z-10">
              <h2 className="text-xl font-semibold text-white mb-4">Search Knowledge Base</h2>
              <div className="space-y-4">
                <div className="flex space-x-4">
                  <select
                    value={searchType}
                    onChange={(e) => setSearchType(e.target.value)}
                    className="px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white focus:outline-none focus:border-violet-500 focus:ring-2 focus:ring-violet-500/50 backdrop-blur-sm"
                  >
                    <option value="text" className="bg-gray-900">Text Search</option>
                    <option value="voice" className="bg-gray-900">Voice Search</option>
                    <option value="image" className="bg-gray-900">Image Search</option>
                  </select>

                  <div className="flex-1 flex space-x-2">
                    <input
                      type="text"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder={searchType === 'text' ? 'Describe your issue or search for knowledge...' : searchType === 'voice' ? 'Click voice button to speak...' : 'Upload an image or describe what you see...'}
                      onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
                      className="flex-1 px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-violet-500 focus:ring-2 focus:ring-violet-500/50 backdrop-blur-sm"
                    />

                    {searchType === 'voice' && (
                      <Button onClick={handleVoiceSearch} className="border border-white/30 text-white px-4 py-2 rounded-lg hover:bg-white/10 transition-all">
                        🎤 Voice
                      </Button>
                    )}

                    {searchType === 'image' && (
                      <Button onClick={handleImageSearch} className="border border-white/30 text-white px-4 py-2 rounded-lg hover:bg-white/10 transition-all">
                        📷 Image
                      </Button>
                    )}

                    <Button onClick={handleSearch} disabled={loading} className="bg-gradient-to-r from-violet-500 to-pink-500 text-white px-6 py-3 rounded-lg hover:shadow-lg hover:shadow-pink-500/30 transition-all duration-300">
                      {loading ? 'Searching...' : '🔍 Search'}
                    </Button>
                  </div>
                </div>

                <div className="text-sm text-gray-400">
                  💡 Try: "How to replace a motor bearing?" or "Electrical panel troubleshooting"
                </div>
              </div>
            </div>
          </div>

          {searchResults.length > 0 && (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="relative overflow-hidden rounded-xl bg-white/5 backdrop-blur-md border border-white/10 p-6">
                <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-green-500/20 to-teal-500/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
                <div className="relative z-10">
                  <h2 className="text-xl font-semibold text-white mb-4">Search Results ({searchResults.length})</h2>
                  <div className="space-y-4">
                    {searchResults.map((result) => (
                      <div
                        key={result.id}
                        className={`p-4 border rounded-lg cursor-pointer transition-all duration-300 ${selectedResult?.id === result.id ? 'border-violet-500 bg-violet-500/10' : 'border-white/10 bg-white/5 hover:border-white/30 hover:bg-white/10'}`}
                        onClick={() => setSelectedResult(result)}
                      >
                        <div className="flex justify-between items-start">
                          <div className="flex-1">
                            <h3 className="font-medium text-white">{result.title}</h3>
                            <p className="text-sm text-gray-400 mt-1">{result.content.substring(0, 100)}...</p>
                            <div className="flex items-center space-x-4 mt-2 text-xs text-gray-500">
                              <span className="text-violet-400">{result.domain}</span>
                              <span>by {result.author}</span>
                              <span>Updated {result.lastUpdated}</span>
                            </div>
                            <div className="flex flex-wrap gap-1 mt-2">
                              {result.tags.map((tag, index) => (
                                <span key={index} className="px-2 py-1 bg-violet-500/20 text-violet-300 text-xs rounded">{tag}</span>
                              ))}
                            </div>
                          </div>
                          <div className="text-right">
                            <div className="text-sm font-medium text-green-400">{(result.relevance * 100).toFixed(0)}% match</div>
                            <Button size="sm" className="mt-2 border border-white/30 text-white px-3 py-1 rounded hover:bg-white/10 transition-all" onClick={(e) => { e.stopPropagation(); handleBookmark(result.id); }}>
                              🔖 Bookmark
                            </Button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="relative overflow-hidden rounded-xl bg-white/5 backdrop-blur-md border border-white/10 p-6">
                <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-blue-500/20 to-cyan-500/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
                <div className="relative z-10">
                  <h2 className="text-xl font-semibold text-white mb-4">Knowledge Details</h2>
                  {selectedResult ? (
                    <div className="space-y-4">
                      <div>
                        <h3 className="font-medium text-lg text-white">{selectedResult.title}</h3>
                        <div className="flex items-center space-x-4 mt-2 text-sm text-gray-400">
                          <span>📁 {selectedResult.domain}</span>
                          <span>👤 {selectedResult.author}</span>
                          <span>📅 {selectedResult.lastUpdated}</span>
                        </div>
                      </div>

                      <div>
                        <h4 className="font-medium text-white mb-2">Solution</h4>
                        <div className="bg-white/5 p-4 rounded text-sm text-gray-300 whitespace-pre-line border border-white/10">{selectedResult.content}</div>
                      </div>

                      <div>
                        <h4 className="font-medium text-white mb-2">Tags</h4>
                        <div className="flex flex-wrap gap-2">
                          {selectedResult.tags.map((tag, index) => (
                            <span key={index} className="px-3 py-1 bg-violet-500/20 text-violet-300 text-sm rounded-full">{tag}</span>
                          ))}
                        </div>
                      </div>

                      <div>
                        <h4 className="font-medium text-white mb-2">Was this helpful?</h4>
                        <div className="flex space-x-2">
                          <Button size="sm" onClick={() => handleFeedback(selectedResult.id, 'positive')} className="bg-gradient-to-r from-green-500 to-teal-500 text-white px-4 py-2 rounded-lg hover:shadow-lg hover:shadow-green-500/30 transition-all">👍 Yes</Button>
                          <Button size="sm" className="border border-white/30 text-white px-4 py-2 rounded-lg hover:bg-white/10 transition-all" onClick={() => handleFeedback(selectedResult.id, 'negative')}>👎 No</Button>
                          <Button size="sm" className="border border-white/30 text-white px-4 py-2 rounded-lg hover:bg-white/10 transition-all" onClick={() => handleFeedback(selectedResult.id, 'suggestion')}>💡 Suggest Improvement</Button>
                        </div>
                      </div>
                    </div>
                  ) : (
                    <div className="text-center text-gray-500 py-8">Select a search result to view details</div>
                  )}
                </div>
              </div>
            </div>
          )}

          <div className="relative overflow-hidden rounded-xl bg-white/5 backdrop-blur-md border border-white/10 p-6">
            <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-orange-500/20 to-amber-500/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
            <div className="relative z-10">
              <h2 className="text-xl font-semibold text-white mb-4">Search Tips</h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                <div className="p-4 rounded-lg bg-white/5 border border-white/10">
                  <h4 className="font-medium text-white mb-2">🔍 Text Search</h4>
                  <p className="text-gray-400">Use natural language to describe your problem. The AI will find relevant solutions from the knowledge base.</p>
                </div>
                <div className="p-4 rounded-lg bg-white/5 border border-white/10">
                  <h4 className="font-medium text-white mb-2">🎤 Voice Search</h4>
                  <p className="text-gray-400">Speak your query in your preferred language. Voice recognition supports multiple regional languages.</p>
                </div>
                <div className="p-4 rounded-lg bg-white/5 border border-white/10">
                  <h4 className="font-medium text-white mb-2">📷 Image Search</h4>
                  <p className="text-gray-400">Upload photos of equipment or issues. AI will analyze images and suggest matching solutions.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default KnowledgeSearch;
