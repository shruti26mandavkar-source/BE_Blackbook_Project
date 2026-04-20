import React, { useState, useEffect } from 'react';
import { adaptiveLearningService } from '../services/adaptiveLearningService';

const TrainingPortal = () => {
  console.log('TrainingPortal component loaded'); // Debug line

  const [personalizedCourses, setPersonalizedCourses] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    loadPersonalizedLearning();
  }, []);

  const loadPersonalizedLearning = async () => {
    try {
      setLoading(true);
      // Mock technician ID and performance data - in real app, get from user context
      const technicianId = 'tech_001';
      const performanceData = {
        issuesResolved: 25,
        avgResolutionTime: 75,
        firstTimeFixRate: 0.65,
        customerSatisfaction: 4.2,
        categoriesWorked: ['plumbing', 'electrical'],
        feedbackScore: 4.0,
        experience: 2,
      };

      const response = await adaptiveLearningService.getPersonalizedLearning(technicianId, performanceData);
      setPersonalizedCourses(response.recommendations);
    } catch (err) {
      console.error('Error loading personalized learning:', err);
      setError('Failed to load personalized recommendations');
      // Fallback to static courses
      setPersonalizedCourses(getStaticCourses());
    } finally {
      setLoading(false);
    }
  };

  const getStaticCourses = () => ({
    recommendedCourses: [
      {
        courseId: 'plumbing_basics',
        title: 'Basic Plumbing',
        duration: 4,
        difficulty: 'beginner',
        priority: 8,
        relevance: 0.9,
      },
      {
        courseId: 'electrical_safety',
        title: 'Electrical Safety',
        duration: 6,
        difficulty: 'intermediate',
        priority: 10,
        relevance: 1.0,
      },
      {
        courseId: 'hvac_fundamentals',
        title: 'HVAC Systems',
        duration: 8,
        difficulty: 'advanced',
        priority: 7,
        relevance: 0.8,
      },
    ],
    progress: {
      completedCourses: 1,
      inProgressCourses: 2,
      overallProgress: 25,
      nextMilestone: 'Complete Electrical Safety course',
    },
    skillGaps: [
      { skill: 'electrical', severity: 0.7, priority: 9 },
      { skill: 'safety', severity: 0.8, priority: 10 },
    ],
  });

  if (loading) {
    return (
      <div className="min-h-screen bg-transparent p-6 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Analyzing your performance and generating personalized training...</p>
        </div>
      </div>
    );
  }

  if (error && !personalizedCourses) {
    return (
      <div className="min-h-screen bg-transparent p-6 flex items-center justify-center">
        <div className="text-center">
          <p className="text-red-600 mb-4">{error}</p>
          <button
            onClick={loadPersonalizedLearning}
            className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
          >
            Retry
          </button>
        </div>
      </div>
    );
  }

  const { recommendedCourses = [], progress = {}, skillGaps = [] } = personalizedCourses || {};

  return (
    <div
      className="min-h-screen bg-transparent p-6"
      style={{
        backgroundImage:
          'url(https://www.workyard.com/wp-content/uploads/2024/05/time-clock-apps-for-small-business-1024x585.jpeg)',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }}
    >
      <div className="max-w-7xl mx-auto">
        <div className="space-y-6 bg-white p-6 rounded-lg">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Adaptive Training Portal</h1>
            <p className="text-gray-600 mt-2">Personalized courses based on your performance data and skill gaps</p>
          </div>

          {/* Skill Gaps Alert */}
          {skillGaps.length > 0 && (
            <div className="bg-yellow-50 border-l-4 border-yellow-400 p-4">
              <div className="flex">
                <div className="flex-shrink-0">
                  <svg className="h-5 w-5 text-yellow-400" viewBox="0 0 20 20" fill="currentColor">
                    <path
                      fillRule="evenodd"
                      d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z"
                      clipRule="evenodd"
                    />
                  </svg>
                </div>
                <div className="ml-3">
                  <p className="text-sm text-yellow-700">
                    <strong>Identified Skill Gaps:</strong> Focus on these areas to improve your performance
                  </p>
                  <ul className="mt-2 text-sm text-yellow-700 list-disc list-inside">
                    {skillGaps.map((gap, index) => (
                      <li key={index}>
                        {gap.skill.charAt(0).toUpperCase() + gap.skill.slice(1)}
                        (Priority: {gap.priority}, Severity: {(gap.severity * 100).toFixed(0)}%)
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          )}

          {/* Personalized Courses Grid */}
          <div className="bg-white shadow-lg rounded-lg p-6">
            <h2 className="text-xl font-semibold mb-4">Recommended Courses for You</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {recommendedCourses.map((course) => (
                <div
                  key={course.courseId}
                  className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow"
                >
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="font-bold text-lg text-blue-600">{course.title}</h3>
                    <span
                      className={`text-xs px-2 py-1 rounded ${
                        course.priority >= 9
                          ? 'bg-red-100 text-red-800'
                          : course.priority >= 7
                            ? 'bg-yellow-100 text-yellow-800'
                            : 'bg-green-100 text-green-800'
                      }`}
                    >
                      Priority {course.priority}
                    </span>
                  </div>
                  <p className="text-gray-600 text-sm mt-2">
                    Personalized recommendation based on your performance data
                  </p>
                  <div className="mt-3 flex justify-between items-center">
                    <span
                      className={`text-xs px-2 py-1 rounded ${
                        course.difficulty === 'beginner'
                          ? 'bg-green-100 text-green-800'
                          : course.difficulty === 'intermediate'
                            ? 'bg-yellow-100 text-yellow-800'
                            : 'bg-red-100 text-red-800'
                      }`}
                    >
                      {course.difficulty}
                    </span>
                    <span className="text-sm text-gray-500">{course.duration} weeks</span>
                  </div>
                  <div className="mt-2">
                    <div className="text-xs text-gray-500">Relevance: {(course.relevance * 100).toFixed(0)}%</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Progress Section */}
          <div className="bg-white shadow rounded-lg p-6">
            <h2 className="text-xl font-semibold mb-4">Your Learning Progress</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
              <div className="text-center">
                <div className="text-2xl font-bold text-blue-600">{progress.completedCourses || 0}</div>
                <div className="text-sm text-gray-600">Completed Courses</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-yellow-600">{progress.inProgressCourses || 0}</div>
                <div className="text-sm text-gray-600">In Progress</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-green-600">{progress.overallProgress || 0}%</div>
                <div className="text-sm text-gray-600">Overall Progress</div>
              </div>
            </div>
            <div>
              <div className="flex justify-between mb-1">
                <span>Overall Training Progress</span>
                <span>{progress.overallProgress || 0}%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div
                  className="bg-blue-600 h-2 rounded-full"
                  style={{ width: `${progress.overallProgress || 0}%` }}
                ></div>
              </div>
            </div>
            {progress.nextMilestone && (
              <p className="mt-3 text-sm text-gray-600">
                <strong>Next Milestone:</strong> {progress.nextMilestone}
              </p>
            )}
          </div>

          {/* Quick Actions */}
          <div className="bg-white shadow rounded-lg p-6">
            <h2 className="text-xl font-semibold mb-4">Quick Actions</h2>
            <div className="flex flex-wrap gap-4">
              <button className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 transition-colors">
                Start Recommended Course
              </button>
              <button className="border border-gray-300 text-gray-700 px-4 py-2 rounded hover:bg-gray-50 transition-colors">
                Browse All Courses
              </button>
              <button className="border border-gray-300 text-gray-700 px-4 py-2 rounded hover:bg-gray-50 transition-colors">
                View Certifications
              </button>
              <button
                onClick={loadPersonalizedLearning}
                className="border border-gray-300 text-gray-700 px-4 py-2 rounded hover:bg-gray-50 transition-colors"
              >
                Refresh Recommendations
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TrainingPortal;
