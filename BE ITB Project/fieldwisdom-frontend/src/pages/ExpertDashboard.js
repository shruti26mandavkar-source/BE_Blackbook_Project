import React, { useState } from 'react';
import {
  UserGroupIcon,
  CheckCircleIcon,
  BookOpenIcon,
  ArrowTrendingUpIcon as TrendingUpIcon,
  StarIcon,
  FireIcon,
  ClockIcon,
  AcademicCapIcon,
  ChartBarIcon,
} from '@heroicons/react/24/outline';

const ExpertDashboard = () => {
  const [stats] = useState({
    solutionsValidated: 47,
    trainingAssigned: 12,
    knowledgeContributions: 23,
    avgRating: 4.8,
    activeTeamMembers: 8,
    reviewsPending: 3,
    performanceScore: 94,
    certifications: 6,
  });

  const [recentActivities] = useState([
    {
      id: 1,
      type: 'validation',
      title: 'HVAC System Repair Solution Validated',
      description: 'Reviewed and approved junior technician solution for cooling system',
      timestamp: '2 hours ago',
      status: 'approved',
    },
    {
      id: 2,
      type: 'training',
      title: 'Advanced Troubleshooting Training Assigned',
      description: 'Assigned to 2 junior technicians for skill development',
      timestamp: '5 hours ago',
      status: 'in-progress',
    },
    {
      id: 3,
      type: 'knowledge',
      title: 'New Knowledge Base Article Published',
      description: 'Electrical safety procedures - Best practices documented',
      timestamp: '1 day ago',
      status: 'completed',
    },
    {
      id: 4,
      type: 'review',
      title: 'Performance Review Submitted',
      description: 'Monthly performance assessment for team members completed',
      timestamp: '2 days ago',
      status: 'completed',
    },
  ]);

  const [topPerformers] = useState([
    {
      id: 1,
      name: 'Amit Singh',
      role: 'Junior Technician',
      performance: 92,
      tasksCompleted: 34,
      rating: 4.7,
    },
    {
      id: 2,
      name: 'Priya Sharma',
      role: 'Junior Technician',
      performance: 88,
      tasksCompleted: 31,
      rating: 4.5,
    },
    {
      id: 3,
      name: 'Rajesh Patel',
      role: 'Junior Technician',
      performance: 85,
      tasksCompleted: 28,
      rating: 4.3,
    },
  ]);

  const getActivityIcon = (type) => {
    switch (type) {
      case 'validation':
        return <CheckCircleIcon className="h-5 w-5 text-green-400" />;
      case 'training':
        return <AcademicCapIcon className="h-5 w-5 text-blue-400" />;
      case 'knowledge':
        return <BookOpenIcon className="h-5 w-5 text-purple-400" />;
      case 'review':
        return <TrendingUpIcon className="h-5 w-5 text-orange-400" />;
      default:
        return <FireIcon className="h-5 w-5 text-gray-400" />;
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'approved':
      case 'completed':
        return 'bg-green-500/20 text-green-400 border-green-500/30';
      case 'in-progress':
        return 'bg-blue-500/20 text-blue-400 border-blue-500/30';
      default:
        return 'bg-gray-500/20 text-gray-400 border-gray-500/30';
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-black p-8">
      {/* Background Effects */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl"></div>
      </div>

      {/* Header */}
      <div className="relative z-10">
        <div className="flex items-center gap-3 mb-2">
          <div className="w-10 h-10 rounded-lg bg-gradient-to-r from-purple-500 to-blue-500 flex items-center justify-center shadow-lg shadow-purple-500/30">
            <ChartBarIcon className="h-6 w-6 text-white" />
          </div>
          <h1 className="text-3xl font-bold text-white">Expert Dashboard</h1>
        </div>
        <p className="text-gray-400">Overview of your expert activities and team performance</p>
      </div>

      {/* Stats Grid */}
      <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mt-8">
        <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-xl p-6 hover:border-purple-500/30 transition-all">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-400 text-sm">Solutions Validated</p>
              <p className="text-3xl font-bold text-white mt-1">{stats.solutionsValidated}</p>
            </div>
            <div className="w-12 h-12 rounded-lg bg-gradient-to-r from-green-500 to-emerald-500 flex items-center justify-center shadow-lg shadow-green-500/30">
              <CheckCircleIcon className="h-6 w-6 text-white" />
            </div>
          </div>
        </div>

        <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-xl p-6 hover:border-blue-500/30 transition-all">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-400 text-sm">Training Assigned</p>
              <p className="text-3xl font-bold text-white mt-1">{stats.trainingAssigned}</p>
            </div>
            <div className="w-12 h-12 rounded-lg bg-gradient-to-r from-blue-500 to-cyan-500 flex items-center justify-center shadow-lg shadow-blue-500/30">
              <AcademicCapIcon className="h-6 w-6 text-white" />
            </div>
          </div>
        </div>

        <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-xl p-6 hover:border-purple-500/30 transition-all">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-400 text-sm">Knowledge Contributions</p>
              <p className="text-3xl font-bold text-white mt-1">{stats.knowledgeContributions}</p>
            </div>
            <div className="w-12 h-12 rounded-lg bg-gradient-to-r from-purple-500 to-pink-500 flex items-center justify-center shadow-lg shadow-purple-500/30">
              <BookOpenIcon className="h-6 w-6 text-white" />
            </div>
          </div>
        </div>

        <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-xl p-6 hover:border-yellow-500/30 transition-all">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-400 text-sm">Average Rating</p>
              <p className="text-3xl font-bold text-white mt-1">{stats.avgRating}</p>
            </div>
            <div className="w-12 h-12 rounded-lg bg-gradient-to-r from-yellow-500 to-orange-500 flex items-center justify-center shadow-lg shadow-yellow-500/30">
              <StarIcon className="h-6 w-6 text-white" />
            </div>
          </div>
        </div>
      </div>

      {/* Recent Activities */}
      <div className="relative z-10 mt-8">
        <h2 className="text-2xl font-bold text-white mb-4 flex items-center gap-2">
          <ClockIcon className="h-6 w-6 text-purple-400" />
          Recent Activities
        </h2>
        <div className="space-y-4">
          {recentActivities.map((activity) => (
            <div
              key={activity.id}
              className="bg-white/5 backdrop-blur-md border border-white/10 rounded-xl p-6 hover:border-purple-500/30 transition-all"
            >
              <div className="flex items-start justify-between">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-lg bg-white/10 flex items-center justify-center">
                    {getActivityIcon(activity.type)}
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-white mb-1">{activity.title}</h3>
                    <p className="text-gray-400 mb-2">{activity.description}</p>
                    <span className="text-sm text-gray-500">{activity.timestamp}</span>
                  </div>
                </div>
                <span className={`px-3 py-1 rounded-full text-xs font-medium border ${getStatusColor(activity.status)}`}>
                  {activity.status}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Top Performers */}
      <div className="relative z-10 mt-8">
        <h2 className="text-2xl font-bold text-white mb-4 flex items-center gap-2">
          <UserGroupIcon className="h-6 w-6 text-blue-400" />
          Top Performers
        </h2>
        <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-xl overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-white/5">
                <tr>
                  <th className="px-6 py-4 text-left text-sm font-medium text-gray-300">Rank</th>
                  <th className="px-6 py-4 text-left text-sm font-medium text-gray-300">Name</th>
                  <th className="px-6 py-4 text-left text-sm font-medium text-gray-300">Role</th>
                  <th className="px-6 py-4 text-left text-sm font-medium text-gray-300">Performance</th>
                  <th className="px-6 py-4 text-left text-sm font-medium text-gray-300">Tasks Completed</th>
                  <th className="px-6 py-4 text-left text-sm font-medium text-gray-300">Rating</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/10">
                {topPerformers.map((performer, index) => (
                  <tr key={performer.id} className="hover:bg-white/5 transition-colors">
                    <td className="px-6 py-4">
                      <div className="flex items-center justify-center w-8 h-8 rounded-full bg-gradient-to-r from-yellow-500 to-orange-500 text-white font-bold text-sm">
                        {index + 1}
                      </div>
                    </td>
                    <td className="px-6 py-4 text-white font-medium">{performer.name}</td>
                    <td className="px-6 py-4 text-gray-400">{performer.role}</td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <div className="w-24 h-2 bg-white/10 rounded-full overflow-hidden">
                          <div
                            className="h-full bg-gradient-to-r from-green-500 to-emerald-500 rounded-full"
                            style={{ width: `${performer.performance}%` }}
                          />
                        </div>
                        <span className="text-white text-sm">{performer.performance}%</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-white">{performer.tasksCompleted}</td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-1">
                        <StarIcon className="h-4 w-4 text-yellow-400" />
                        <span className="text-white">{performer.rating}</span>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ExpertDashboard;
