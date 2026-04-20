import React, { useState, useEffect } from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '../components/ui/Card';
import Button from '../components/ui/Button';

const KnowledgeReview = () => {
  const [pendingSubmissions, setPendingSubmissions] = useState([]);
  const [selectedSubmission, setSelectedSubmission] = useState(null);
  const [reviewAction, setReviewAction] = useState('');
  const [expertNotes, setExpertNotes] = useState('');

  useEffect(() => {
    // TODO: Fetch pending submissions from API
    const mockSubmissions = [
      {
        id: 1,
        title: 'Motor Bearing Replacement Procedure',
        author: 'Junior Technician A',
        submittedAt: '2024-01-15',
        domain: 'Mechanical',
        content: 'Step-by-step guide for replacing motor bearings...',
        status: 'pending',
      },
      {
        id: 2,
        title: 'Electrical Panel Troubleshooting',
        author: 'Junior Technician B',
        submittedAt: '2024-01-14',
        domain: 'Electrical',
        content: 'Common electrical panel issues and solutions...',
        status: 'pending',
      },
    ];
    setPendingSubmissions(mockSubmissions);
  }, []);

  const handleReview = async (submissionId, action) => {
    try {
      // TODO: Implement review API call
      console.log('Review action:', { submissionId, action, expertNotes });

      // Update local state
      setPendingSubmissions((prev) => prev.filter((sub) => sub.id !== submissionId));
      setSelectedSubmission(null);
      setReviewAction('');
      setExpertNotes('');

      alert(`Knowledge ${action} successfully!`);
    } catch (error) {
      console.error('Review failed:', error);
      alert('Failed to process review');
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold text-gray-900">Knowledge Review</h1>
        <div className="text-sm text-gray-600">{pendingSubmissions.length} pending submissions</div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Pending Submissions List */}
        <Card>
          <CardHeader>
            <CardTitle>Pending Submissions</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {pendingSubmissions.map((submission) => (
                <div
                  key={submission.id}
                  className={`p-4 border rounded-lg cursor-pointer transition-colors ${
                    selectedSubmission?.id === submission.id
                      ? 'border-blue-500 bg-blue-50'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                  onClick={() => setSelectedSubmission(submission)}
                >
                  <div className="flex justify-between items-start">
                    <div className="flex-1">
                      <h3 className="font-medium text-gray-900">{submission.title}</h3>
                      <p className="text-sm text-gray-600">by {submission.author}</p>
                      <p className="text-xs text-gray-500">
                        {submission.domain} • Submitted {submission.submittedAt}
                      </p>
                    </div>
                    <span className="px-2 py-1 text-xs bg-yellow-100 text-yellow-800 rounded">Pending</span>
                  </div>
                </div>
              ))}
              {pendingSubmissions.length === 0 && (
                <p className="text-center text-gray-500 py-8">No pending submissions to review</p>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Review Panel */}
        <Card>
          <CardHeader>
            <CardTitle>Review Submission</CardTitle>
          </CardHeader>
          <CardContent>
            {selectedSubmission ? (
              <div className="space-y-4">
                <div>
                  <h3 className="font-medium text-lg">{selectedSubmission.title}</h3>
                  <p className="text-sm text-gray-600">by {selectedSubmission.author}</p>
                  <p className="text-xs text-gray-500">
                    {selectedSubmission.domain} • Submitted {selectedSubmission.submittedAt}
                  </p>
                </div>

                <div>
                  <h4 className="font-medium mb-2">Content Preview</h4>
                  <div className="bg-gray-50 p-3 rounded text-sm max-h-40 overflow-y-auto">
                    {selectedSubmission.content}
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">Expert Notes (Optional)</label>
                  <textarea
                    value={expertNotes}
                    onChange={(e) => setExpertNotes(e.target.value)}
                    rows={3}
                    className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Add corrections, suggestions, or additional notes..."
                  />
                </div>

                <div className="flex space-x-3">
                  <Button
                    onClick={() => handleReview(selectedSubmission.id, 'approved')}
                    className="bg-green-600 hover:bg-green-700"
                  >
                    ✅ Approve
                  </Button>
                  <Button
                    onClick={() => handleReview(selectedSubmission.id, 'edited')}
                    className="bg-blue-600 hover:bg-blue-700"
                  >
                    ✏️ Approve with Edits
                  </Button>
                  <Button
                    onClick={() => handleReview(selectedSubmission.id, 'merged')}
                    className="bg-purple-600 hover:bg-purple-700"
                  >
                    🔗 Merge
                  </Button>
                  <Button
                    variant="outline"
                    onClick={() => {
                      setSelectedSubmission(null);
                      setExpertNotes('');
                    }}
                  >
                    Cancel
                  </Button>
                </div>
              </div>
            ) : (
              <div className="text-center text-gray-500 py-8">Select a submission to review</div>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Review Guidelines */}
      <Card>
        <CardHeader>
          <CardTitle>Review Guidelines</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
            <div className="p-4 bg-green-50 rounded-lg">
              <h4 className="font-medium text-green-800 mb-2">✅ Approve</h4>
              <p className="text-green-700">Content is accurate, well-written, and ready for publication.</p>
            </div>
            <div className="p-4 bg-blue-50 rounded-lg">
              <h4 className="font-medium text-blue-800 mb-2">✏️ Approve with Edits</h4>
              <p className="text-blue-700">Content needs minor corrections or improvements before approval.</p>
            </div>
            <div className="p-4 bg-purple-50 rounded-lg">
              <h4 className="font-medium text-purple-800 mb-2">🔗 Merge</h4>
              <p className="text-purple-700">Content should be combined with existing knowledge articles.</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default KnowledgeReview;
