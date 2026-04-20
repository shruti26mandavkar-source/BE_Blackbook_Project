import React, { useState } from 'react';
import { StarIcon } from '@heroicons/react/24/solid';
import { StarIcon as StarOutlineIcon } from '@heroicons/react/24/outline';

const Feedback = () => {
  const [feedbackData, setFeedbackData] = useState({
    type: 'general',
    rating: 0,
    subject: '',
    description: '',
    category: '',
    urgency: 'medium',
    contactInfo: '',
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFeedbackData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleRatingChange = (rating) => {
    setFeedbackData((prev) => ({
      ...prev,
      rating,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      // Simulate API call
      console.log('Submitting feedback:', feedbackData);

      // Show success message
      setSubmitted(true);

      // Reset form after 2 seconds
      setTimeout(() => {
        setFeedbackData({
          type: 'general',
          rating: 0,
          subject: '',
          description: '',
          category: '',
          urgency: 'medium',
          contactInfo: '',
        });
        setSubmitted(false);
      }, 2000);
    } catch (error) {
      console.error('Error submitting feedback:', error);
      alert('Error submitting feedback. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const feedbackTypes = [
    { value: 'general', label: 'General Feedback', icon: '💬' },
    { value: 'bug', label: 'Bug Report', icon: '🐛' },
    { value: 'feature', label: 'Feature Request', icon: '✨' },
    { value: 'improvement', label: 'Improvement Suggestion', icon: '🚀' },
    { value: 'support', label: 'Technical Support', icon: '🛠️' },
  ];

  const categories = [
    'User Interface',
    'Performance',
    'Functionality',
    'Documentation',
    'Training',
    'Integration',
    'Security',
    'Other',
  ];

  const urgencyLevels = [
    {
      value: 'low',
      label: 'Low Priority',
      color: 'bg-green-100 text-green-800',
    },
    {
      value: 'medium',
      label: 'Medium Priority',
      color: 'bg-yellow-100 text-yellow-800',
    },
    { value: 'high', label: 'High Priority', color: 'bg-red-100 text-red-800' },
    { value: 'critical', label: 'Critical', color: 'bg-red-200 text-red-900' },
  ];

  if (submitted) {
    return (
      <div className="space-y-6 animate-fade-in">
        <div className="max-w-2xl mx-auto bg-white shadow rounded-lg p-8 text-center">
          <div className="text-6xl mb-4">✅</div>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Thank You for Your Feedback!</h2>
          <p className="text-gray-600">
            Your feedback has been submitted successfully. We appreciate your input in helping us improve FieldWisdom.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen p-8">
      {/* Header - Enhanced with Glassmorphism */}
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-purple-600/20 via-pink-600/20 to-rose-600/20 backdrop-blur-md border border-white/10 p-8 mb-8">
        <div className="absolute top-0 right-0 w-64 h-64 bg-purple-500/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
        <div className="absolute bottom-0 left-0 w-48 h-48 bg-pink-500/20 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2"></div>
        <div className="relative z-10">
          <h1 className="text-4xl font-bold text-white mb-4">Feedback</h1>
          <p className="text-lg text-gray-300 mb-6">
            Help us improve by sharing your valuable feedback.
          </p>
        </div>
      </div>
      <form className="bg-white shadow-md rounded-lg p-6">
        <div className="mb-4">
          <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="subject">
            Subject
          </label>
          <input
            className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
            id="subject"
            name="subject"
            type="text"
            placeholder="Enter subject"
            value={feedbackData.subject}
            onChange={handleInputChange}
          />
        </div>
        <div className="mb-4">
          <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="description">
            Description
          </label>
          <textarea
            className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
            id="description"
            name="description"
            placeholder="Enter description"
            value={feedbackData.description}
            onChange={handleInputChange}
          />
        </div>
        <div className="mb-4">
          <label className="block text-gray-700 text-sm font-bold mb-2">Rating</label>
          <div className="flex items-center">
            {[1, 2, 3, 4, 5].map((star) => (
              <button
                key={star}
                type="button"
                onClick={() => handleRatingChange(star)}
                className="focus:outline-none"
              >
                {feedbackData.rating >= star ? (
                  <StarIcon className="h-6 w-6 text-yellow-500" />
                ) : (
                  <StarOutlineIcon className="h-6 w-6 text-gray-400" />
                )}
              </button>
            ))}
          </div>
        </div>
        <div className="flex items-center justify-between">
          <button
            className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline"
            type="submit"
            disabled={isSubmitting}
          >
            {isSubmitting ? 'Submitting...' : 'Submit Feedback'}
          </button>
        </div>
      </form>
    </div>
  );
};

export default Feedback;
