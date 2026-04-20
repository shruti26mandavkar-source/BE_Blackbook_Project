import React, { useState, useEffect } from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '../components/ui/Card';
import Button from '../components/ui/Button';

const FeedbackAnalysis = () => {
  const [feedbackData, setFeedbackData] = useState([]);
  const [selectedKnowledge, setSelectedKnowledge] = useState(null);
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    // TODO: Fetch feedback data from API
    const mockFeedback = [
      {
        id: 1,
        title: 'Motor Bearing Replacement',
        positive: 15,
        negative: 2,
        suggestions: 3,
        avgRating: 4.2,
        totalFeedback: 20,
        recentQueries: [
          { query: 'How to check bearing wear?', count: 5 },
          { query: 'Bearing replacement tools?', count: 3 },
        ],
      },
      {
        id: 2,
        title: 'Electrical Panel Troubleshooting',
        positive: 8,
        negative: 1,
        suggestions: 2,
        avgRating: 4.5,
        totalFeedback: 11,
        recentQueries: [
          { query: 'Panel fuse replacement?', count: 4 },
          { query: 'Circuit breaker testing?', count: 2 },
        ],
      },
    ];
    setFeedbackData(mockFeedback);
  }, []);

  const filteredData = feedbackData.filter((item) => {
    if (filter === 'all') return true;
    if (filter === 'high') return item.avgRating >= 4.0;
    if (filter === 'low') return item.avgRating < 3.5;
    return true;
  });

  const handleImprove = (knowledgeId) => {
    // TODO: Navigate to knowledge edit page
    console.log('Improve knowledge:', knowledgeId);
    alert('Redirecting to knowledge improvement page...');
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold text-gray-900">Feedback Analysis</h1>
        <div className="flex space-x-2">
          <select
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            <option value="all">All Feedback</option>
            <option value="high">High Rated (≥4.0)</option>
            <option value="low">Needs Improvement ({'<'}3.5)</option>
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Feedback Overview */}
        <Card>
          <CardHeader>
            <CardTitle>Knowledge Performance</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {filteredData.map((item) => (
                <div
                  key={item.id}
                  className={`p-4 border rounded-lg cursor-pointer transition-colors ${
                    selectedKnowledge?.id === item.id
                      ? 'border-blue-500 bg-blue-50'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                  onClick={() => setSelectedKnowledge(item)}
                >
                  <div className="flex justify-between items-start">
                    <div className="flex-1">
                      <h3 className="font-medium text-gray-900">{item.title}</h3>
                      <div className="flex items-center space-x-4 mt-2 text-sm">
                        <span className="flex items-center">⭐ {item.avgRating}/5</span>
                        <span className="text-green-600">👍 {item.positive}</span>
                        <span className="text-red-600">👎 {item.negative}</span>
                        <span className="text-blue-600">💡 {item.suggestions}</span>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-lg font-bold text-gray-900">{item.totalFeedback}</div>
                      <div className="text-xs text-gray-500">total feedback</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Detailed Analysis */}
        <Card>
          <CardHeader>
            <CardTitle>Detailed Analysis</CardTitle>
          </CardHeader>
          <CardContent>
            {selectedKnowledge ? (
              <div className="space-y-6">
                <div>
                  <h3 className="font-medium text-lg">{selectedKnowledge.title}</h3>
                  <div className="grid grid-cols-2 gap-4 mt-4">
                    <div className="text-center p-3 bg-green-50 rounded">
                      <div className="text-2xl font-bold text-green-600">{selectedKnowledge.positive}</div>
                      <div className="text-sm text-green-700">Positive</div>
                    </div>
                    <div className="text-center p-3 bg-red-50 rounded">
                      <div className="text-2xl font-bold text-red-600">{selectedKnowledge.negative}</div>
                      <div className="text-sm text-red-700">Negative</div>
                    </div>
                    <div className="text-center p-3 bg-blue-50 rounded">
                      <div className="text-2xl font-bold text-blue-600">{selectedKnowledge.suggestions}</div>
                      <div className="text-sm text-blue-700">Suggestions</div>
                    </div>
                    <div className="text-center p-3 bg-yellow-50 rounded">
                      <div className="text-2xl font-bold text-yellow-600">{selectedKnowledge.avgRating}</div>
                      <div className="text-sm text-yellow-700">Avg Rating</div>
                    </div>
                  </div>
                </div>

                <div>
                  <h4 className="font-medium mb-3">Frequently Asked Queries</h4>
                  <div className="space-y-2">
                    {selectedKnowledge.recentQueries.map((query, index) => (
                      <div key={index} className="flex justify-between items-center p-2 bg-gray-50 rounded">
                        <span className="text-sm">{query.query}</span>
                        <span className="text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded">{query.count} times</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="flex space-x-3">
                  <Button onClick={() => handleImprove(selectedKnowledge.id)} className="bg-blue-600 hover:bg-blue-700">
                    ✏️ Improve Content
                  </Button>
                  <Button variant="outline" onClick={() => setSelectedKnowledge(null)}>
                    Close
                  </Button>
                </div>
              </div>
            ) : (
              <div className="text-center text-gray-500 py-8">Select knowledge to view detailed analysis</div>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Overall Statistics */}
      <Card>
        <CardHeader>
          <CardTitle>Overall Statistics</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="text-center p-4 bg-blue-50 rounded-lg">
              <div className="text-3xl font-bold text-blue-600">
                {feedbackData.reduce((sum, item) => sum + item.totalFeedback, 0)}
              </div>
              <div className="text-sm text-blue-700">Total Feedback</div>
            </div>
            <div className="text-center p-4 bg-green-50 rounded-lg">
              <div className="text-3xl font-bold text-green-600">
                {feedbackData.reduce((sum, item) => sum + item.positive, 0)}
              </div>
              <div className="text-sm text-green-700">Positive Ratings</div>
            </div>
            <div className="text-center p-4 bg-yellow-50 rounded-lg">
              <div className="text-3xl font-bold text-yellow-600">
                {(
                  feedbackData.reduce((sum, item) => sum + item.avgRating * item.totalFeedback, 0) /
                  Math.max(
                    feedbackData.reduce((sum, item) => sum + item.totalFeedback, 0),
                    1
                  )
                ).toFixed(1)}
              </div>
              <div className="text-sm text-yellow-700">Average Rating</div>
            </div>
            <div className="text-center p-4 bg-purple-50 rounded-lg">
              <div className="text-3xl font-bold text-purple-600">
                {feedbackData.reduce((sum, item) => sum + item.suggestions, 0)}
              </div>
              <div className="text-sm text-purple-700">Improvement Suggestions</div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default FeedbackAnalysis;
