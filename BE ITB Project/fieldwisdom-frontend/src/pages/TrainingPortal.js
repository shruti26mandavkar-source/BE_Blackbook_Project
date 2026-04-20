import React from 'react';

const TrainingPortal = () => {
  console.log('TrainingPortal component loaded'); // Debug line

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
            <h1 className="text-3xl font-bold text-gray-900">Training Portal</h1>
            <p className="text-gray-600 mt-2">Structured courses and certification for technicians</p>
          </div>

          {/* Training Courses Grid */}
          <div className="bg-white shadow-lg rounded-lg p-6">
            <h2 className="text-xl font-semibold mb-4">Available Courses</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <div className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
                <h3 className="font-bold text-lg text-blue-600">Basic Plumbing</h3>
                <p className="text-gray-600 text-sm mt-2">Fundamentals of residential plumbing systems</p>
                <div className="mt-3 flex justify-between items-center">
                  <span className="text-xs bg-green-100 text-green-800 px-2 py-1 rounded">Beginner</span>
                  <span className="text-sm text-gray-500">4 weeks</span>
                </div>
              </div>

              <div className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
                <h3 className="font-bold text-lg text-blue-600">Electrical Safety</h3>
                <p className="text-gray-600 text-sm mt-2">Safety protocols and electrical code compliance</p>
                <div className="mt-3 flex justify-between items-center">
                  <span className="text-xs bg-yellow-100 text-yellow-800 px-2 py-1 rounded">Intermediate</span>
                  <span className="text-sm text-gray-500">6 weeks</span>
                </div>
              </div>

              <div className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
                <h3 className="font-bold text-lg text-blue-600">HVAC Systems</h3>
                <p className="text-gray-600 text-sm mt-2">Heating, ventilation and air conditioning fundamentals</p>
                <div className="mt-3 flex justify-between items-center">
                  <span className="text-xs bg-red-100 text-red-800 px-2 py-1 rounded">Advanced</span>
                  <span className="text-sm text-gray-500">8 weeks</span>
                </div>
              </div>
            </div>
          </div>

          {/* Progress Section */}
          <div className="bg-white shadow rounded-lg p-6">
            <h2 className="text-xl font-semibold mb-4">Your Progress</h2>
            <div className="space-y-4">
              <div>
                <div className="flex justify-between mb-1">
                  <span>Basic Plumbing Course</span>
                  <span>25%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div className="bg-blue-600 h-2 rounded-full" style={{ width: '25%' }}></div>
                </div>
              </div>
              <div>
                <div className="flex justify-between mb-1">
                  <span>Electrical Safety</span>
                  <span>0%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div className="bg-blue-600 h-2 rounded-full" style={{ width: '0%' }}></div>
                </div>
              </div>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="bg-white shadow rounded-lg p-6">
            <h2 className="text-xl font-semibold mb-4">Quick Actions</h2>
            <div className="flex space-x-4">
              <button className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 transition-colors">
                Continue Learning
              </button>
              <button className="border border-gray-300 text-gray-700 px-4 py-2 rounded hover:bg-gray-50 transition-colors">
                Browse Courses
              </button>
              <button className="border border-gray-300 text-gray-700 px-4 py-2 rounded hover:bg-gray-50 transition-colors">
                View Certifications
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TrainingPortal;
