import React, { useState } from 'react';
import {
  ChartBarIcon,
  StarIcon,
  MagnifyingGlassIcon,
} from '@heroicons/react/24/outline';

const PerformanceMonitoring = () => {
  const [selectedTeamMember, setSelectedTeamMember] = useState(null);
  const [timeRange, setTimeRange] = useState('month');

  const [teamMembers] = useState([
    {
      id: 1,
      name: 'Amit Singh',
      role: 'Junior Technician',
      avatar: '👨‍🔧',
      overallRating: 4.7,
      tasksCompleted: 34,
      tasksInProgress: 2,
      averageRating: 4.7,
      qualityScore: 92,
      responseTime: '2.5 hours',
      trainingProgress: 85,
      certifications: 3,
      metrics: {
        week: { tasks: 8, rating: 4.8, quality: 94 },
        month: { tasks: 34, rating: 4.7, quality: 92 },
        quarter: { tasks: 98, rating: 4.6, quality: 90 },
      },
    },
    {
      id: 2,
      name: 'Priya Sharma',
      role: 'Junior Technician',
      avatar: '👩‍🔧',
      overallRating: 4.5,
      tasksCompleted: 31,
      tasksInProgress: 1,
      averageRating: 4.5,
      qualityScore: 88,
      responseTime: '3 hours',
      trainingProgress: 78,
      certifications: 2,
      metrics: {
        week: { tasks: 7, rating: 4.6, quality: 89 },
        month: { tasks: 31, rating: 4.5, quality: 88 },
        quarter: { tasks: 92, rating: 4.4, quality: 87 },
      },
    },
    {
      id: 3,
      name: 'Rajesh Patel',
      role: 'Junior Technician',
      avatar: '👨‍💼',
      overallRating: 4.3,
      tasksCompleted: 28,
      tasksInProgress: 3,
      averageRating: 4.3,
      qualityScore: 85,
      responseTime: '3.5 hours',
      trainingProgress: 65,
      certifications: 1,
      metrics: {
        week: { tasks: 6, rating: 4.4, quality: 86 },
        month: { tasks: 28, rating: 4.3, quality: 85 },
        quarter: { tasks: 85, rating: 4.2, quality: 83 },
      },
    },
    {
      id: 4,
      name: 'Nisha Kumar',
      role: 'Junior Technician',
      avatar: '👩‍💻',
      overallRating: 4.6,
      tasksCompleted: 30,
      tasksInProgress: 2,
      averageRating: 4.6,
      qualityScore: 90,
      responseTime: '2.8 hours',
      trainingProgress: 82,
      certifications: 3,
      metrics: {
        week: { tasks: 7, rating: 4.7, quality: 91 },
        month: { tasks: 30, rating: 4.6, quality: 90 },
        quarter: { tasks: 95, rating: 4.5, quality: 89 },
      },
    },
  ]);

  const metrics = selectedTeamMember ? selectedTeamMember.metrics[timeRange] : null;

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-black p-8">
      {/* Background Effects */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-orange-500/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl"></div>
      </div>

      {/* Header */}
      <div className="relative z-10">
        <div className="flex items-center gap-3 mb-2">
          <div className="w-10 h-10 rounded-lg bg-gradient-to-r from-orange-500 to-amber-500 flex items-center justify-center shadow-lg shadow-orange-500/30">
            <ChartBarIcon className="h-6 w-6 text-white" />
          </div>
          <h1 className="text-3xl font-bold text-white">Performance Monitoring</h1>
        </div>
        <p className="text-gray-400">Track and monitor team performance metrics</p>
      </div>

      {/* Time Range Selector */}
      {selectedTeamMember && (
        <div className="relative z-10 flex gap-2 mt-6">
          {['week', 'month', 'quarter'].map((range) => (
            <button
              key={range}
              onClick={() => setTimeRange(range)}
              className={`px-4 py-2 rounded-lg font-medium transition-all ${
                timeRange === range
                  ? 'bg-gradient-to-r from-orange-500 to-amber-500 text-white shadow-lg shadow-orange-500/30'
                  : 'bg-white/10 text-gray-300 hover:bg-white/20 border border-white/10'
              }`}
            >
              {range.charAt(0).toUpperCase() + range.slice(1)}
            </button>
          ))}
        </div>
      )}

      <div className="relative z-10 grid grid-cols-1 lg:grid-cols-3 gap-6 mt-6">
        {/* Team Members List */}
        <div className="lg:col-span-1">
          <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-xl overflow-hidden">
            <div className="bg-gradient-to-r from-orange-500/20 to-amber-500/20 border-b border-white/10 px-6 py-4">
              <h2 className="text-lg font-semibold text-white">Team Members</h2>
            </div>
            <div className="p-4">
              <div className="space-y-3">
                {teamMembers.map((member) => (
                  <button
                    key={member.id}
                    onClick={() => setSelectedTeamMember(member)}
                    className={`w-full text-left p-4 rounded-xl border-2 transition-all ${
                      selectedTeamMember?.id === member.id
                        ? 'border-orange-500 bg-orange-500/10 shadow-lg shadow-orange-500/20'
                        : 'border-white/10 bg-white/5 hover:border-orange-500/50 hover:bg-white/10'
                    }`}
                  >
                    <div className="flex items-center gap-3 mb-2">
                      <span className="text-2xl">{member.avatar}</span>
                      <div className="flex-1">
                        <p className="font-semibold text-white">{member.name}</p>
                        <p className="text-xs text-gray-400">{member.role}</p>
                      </div>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <div className="flex items-center gap-1">
                        <StarIcon className="h-4 w-4 text-yellow-500 fill-yellow-500" />
                        <span className="font-semibold text-white">{member.overallRating}</span>
                      </div>
                      <span className="text-gray-400">{member.tasksCompleted} tasks</span>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Performance Details */}
        {selectedTeamMember && (
          <div className="lg:col-span-2 space-y-6">
            {/* Overview Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-xl p-4">
                <div className="text-center">
                  <div className="text-3xl font-bold bg-gradient-to-r from-orange-400 to-amber-400 bg-clip-text text-transparent">
                    {selectedTeamMember.tasksCompleted}
                  </div>
                  <div className="text-xs text-gray-400 mt-1">Completed</div>
                </div>
              </div>

              <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-xl p-4">
                <div className="text-center">
                  <div className="text-3xl font-bold bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
                    {selectedTeamMember.qualityScore}%
                  </div>
                  <div className="text-xs text-gray-400 mt-1">Quality</div>
                </div>
              </div>

              <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-xl p-4">
                <div className="text-center">
                  <div className="text-2xl font-bold flex items-center justify-center gap-1">
                    <StarIcon className="h-5 w-5 fill-yellow-500 text-yellow-500" />
                    <span className="text-white">{selectedTeamMember.averageRating}</span>
                  </div>
                  <div className="text-xs text-gray-400 mt-1">Rating</div>
                </div>
              </div>

              <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-xl p-4">
                <div className="text-center">
                  <div className="text-3xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                    {selectedTeamMember.trainingProgress}%
                  </div>
                  <div className="text-xs text-gray-400 mt-1">Training</div>
                </div>
              </div>
            </div>

            {/* Detailed Metrics */}
            <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-xl overflow-hidden">
              <div className="bg-gradient-to-r from-orange-500/20 to-amber-500/20 border-b border-white/10 px-6 py-4">
                <h2 className="text-lg font-semibold text-white">
                  Performance Metrics - {timeRange.charAt(0).toUpperCase() + timeRange.slice(1)}
                </h2>
              </div>
              <div className="p-6 space-y-6">
                {/* Tasks Completed */}
                <div>
                  <div className="flex justify-between items-center mb-3">
                    <div>
                      <p className="font-semibold text-white">Tasks Completed</p>
                      <p className="text-sm text-gray-400">This {timeRange}</p>
                    </div>
                    <span className="text-2xl font-bold bg-gradient-to-r from-orange-400 to-amber-400 bg-clip-text text-transparent">
                      {metrics?.tasks}
                    </span>
                  </div>
                  <div className="w-full bg-gray-700/50 rounded-full h-3">
                    <div
                      className="bg-gradient-to-r from-orange-500 to-amber-500 h-3 rounded-full"
                      style={{ width: `${(metrics?.tasks / 10) * 100}%` }}
                    />
                  </div>
                </div>

                {/* Quality Score */}
                <div>
                  <div className="flex justify-between items-center mb-3">
                    <div>
                      <p className="font-semibold text-white">Quality Score</p>
                      <p className="text-sm text-gray-400">Work quality and accuracy</p>
                    </div>
                    <span className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
                      {metrics?.quality}%
                    </span>
                  </div>
                  <div className="w-full bg-gray-700/50 rounded-full h-3">
                    <div
                      className="bg-gradient-to-r from-blue-500 to-cyan-500 h-3 rounded-full"
                      style={{ width: `${metrics?.quality}%` }}
                    />
                  </div>
                </div>

                {/* Rating Distribution */}
                <div>
                  <p className="font-semibold text-white mb-3">Average Rating</p>
                  <div className="flex items-center gap-3">
                    <div className="flex gap-1">
                      {[...Array(5)].map((_, i) => (
                        <span
                          key={i}
                          className={i < Math.floor(metrics?.rating) ? 'text-yellow-500 text-2xl' : 'text-gray-600 text-2xl'}
                        >
                          ★
                        </span>
                      ))}
                    </div>
                    <span className="font-bold text-lg text-white">{metrics?.rating}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Additional Info */}
            <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-xl overflow-hidden">
              <div className="bg-gradient-to-r from-blue-500/20 to-cyan-500/20 border-b border-white/10 px-6 py-4">
                <h2 className="text-lg font-semibold text-white">Additional Information</h2>
              </div>
              <div className="p-6">
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div className="bg-white/5 rounded-lg p-4 border border-white/10">
                    <p className="text-gray-400 mb-1">Response Time</p>
                    <p className="font-semibold text-white">{selectedTeamMember.responseTime}</p>
                  </div>
                  <div className="bg-white/5 rounded-lg p-4 border border-white/10">
                    <p className="text-gray-400 mb-1">Certifications</p>
                    <p className="font-semibold text-white">{selectedTeamMember.certifications}</p>
                  </div>
                  <div className="bg-white/5 rounded-lg p-4 border border-white/10">
                    <p className="text-gray-400 mb-1">In Progress</p>
                    <p className="font-semibold text-white">{selectedTeamMember.tasksInProgress} tasks</p>
                  </div>
                  <div className="bg-white/5 rounded-lg p-4 border border-white/10">
                    <p className="text-gray-400 mb-1">Training Progress</p>
                    <p className="font-semibold text-white">{selectedTeamMember.trainingProgress}%</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {!selectedTeamMember && (
          <div className="lg:col-span-2 flex items-center justify-center">
            <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-xl p-12 text-center">
              <MagnifyingGlassIcon className="h-16 w-16 text-gray-600 mx-auto mb-4" />
              <p className="text-lg text-gray-400">Select a team member to view their performance metrics</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default PerformanceMonitoring;
