/* eslint-disable prettier/prettier */
import React, { useState } from 'react';
import { Card, CardHeader, CardContent } from '../components/ui/Card';
import Button from '../components/ui/Button';
import {
  ChartBarIcon,
  CheckCircleIcon,
  ClockIcon,
  ExclamationTriangleIcon,
  UserGroupIcon,
  ArrowTrendingUpIcon as TrendingUpIcon,
  BookOpenIcon,
  DocumentTextIcon,
  ArrowDownTrayIcon,
} from '@heroicons/react/24/outline';

const TaskMonitoring = () => {
  const [timeRange, setTimeRange] = useState('7d');

  const taskStats = {
    total: 12456,
    completed: 10892,
    pending: 1564,
    overdue: 234,
    completionRate: 87.4,
  };

  const knowledgeStats = {
    totalContributions: 3456,
    approvedArticles: 2890,
    pendingReviews: 566,
    totalViews: 45678,
    topContributors: 45,
  };

  const recentTasks = [
    {
      id: 1,
      title: 'Emergency Plumbing Repair',
      technician: 'Rajesh Kumar',
      status: 'completed',
      priority: 'high',
      completedAt: '2 hours ago',
      location: 'Mumbai, MH',
    },
    {
      id: 2,
      title: 'AC Unit Maintenance',
      technician: 'Priya Sharma',
      status: 'in-progress',
      priority: 'medium',
      dueDate: 'Today 5:00 PM',
      location: 'Delhi, DL',
    },
    {
      id: 3,
      title: 'Electrical Panel Upgrade',
      technician: 'Amit Singh',
      status: 'pending',
      priority: 'high',
      dueDate: 'Tomorrow 10:00 AM',
      location: 'Bangalore, KA',
    },
    {
      id: 4,
      title: 'Refrigerator Repair',
      technician: 'Sneha Patel',
      status: 'overdue',
      priority: 'low',
      dueDate: 'Yesterday',
      location: 'Chennai, TN',
    },
  ];

  const knowledgeContributions = [
    {
      id: 1,
      title: 'Advanced Pipe Leak Detection Techniques',
      author: 'Rajesh Kumar',
      status: 'approved',
      views: 1247,
      likes: 89,
      submittedAt: '3 days ago',
    },
    {
      id: 2,
      title: 'Smart Home Electrical Integration Guide',
      author: 'Priya Sharma',
      status: 'pending-review',
      views: 0,
      likes: 0,
      submittedAt: '1 day ago',
    },
    {
      id: 3,
      title: 'HVAC System Troubleshooting Flowchart',
      author: 'Amit Singh',
      status: 'approved',
      views: 2156,
      likes: 156,
      submittedAt: '1 week ago',
    },
  ];

  // CSV data for exports
  const tasksCSVData = recentTasks.map((task) => ({
    ID: task.id,
    Title: task.title,
    Technician: task.technician,
    Status: task.status.replace('-', ' '),
    Priority: task.priority,
    Date: task.completedAt || task.dueDate,
    Location: task.location,
  }));

  const tasksCSVHeaders = [
    { label: 'ID', key: 'ID' },
    { label: 'Title', key: 'Title' },
    { label: 'Technician', key: 'Technician' },
    { label: 'Status', key: 'Status' },
    { label: 'Priority', key: 'Priority' },
    { label: 'Date', key: 'Date' },
    { label: 'Location', key: 'Location' },
  ];

  const knowledgeCSVData = knowledgeContributions.map((contribution) => ({
    ID: contribution.id,
    Title: contribution.title,
    Author: contribution.author,
    Status: contribution.status.replace('-', ' '),
    Views: contribution.views,
    Likes: contribution.likes,
    SubmittedAt: contribution.submittedAt,
  }));

  const knowledgeCSVHeaders = [
    { label: 'ID', key: 'ID' },
    { label: 'Title', key: 'Title' },
    { label: 'Author', key: 'Author' },
    { label: 'Status', key: 'Status' },
    { label: 'Views', key: 'Views' },
    { label: 'Likes', key: 'Likes' },
    { label: 'Submitted At', key: 'SubmittedAt' },
  ];

  const getStatusColor = (status) => {
    switch (status) {
      case 'completed':
        return 'text-green-600 bg-green-100';
      case 'in-progress':
        return 'text-blue-600 bg-blue-100';
      case 'pending':
        return 'text-yellow-600 bg-yellow-100';
      case 'overdue':
        return 'text-red-600 bg-red-100';
      default:
        return 'text-gray-600 bg-gray-100';
    }
  };

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'high':
        return 'text-red-600';
      case 'medium':
        return 'text-yellow-600';
      case 'low':
        return 'text-green-600';
      default:
        return 'text-gray-600';
    }
  };

  return (
    <div className="space-y-8 p-6 animate-fade-in">
      {/* Header - Enhanced with Glassmorphism */}
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-blue-600/20 via-indigo-600/20 to-purple-600/20 backdrop-blur-md border border-white/10 p-8">
        <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
        <div className="absolute bottom-0 left-0 w-48 h-48 bg-purple-500/20 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2"></div>
        <div className="relative z-10">
          <h1 className="text-4xl font-bold text-white mb-4 animate-slide-up">Task & Knowledge Monitoring</h1>
          <p className="text-lg text-gray-300 mb-6">
            Monitor task completion rates and track knowledge contributions across your team.
          </p>
          <div className="flex flex-wrap gap-4">
            <select
              value={timeRange}
              onChange={(e) => setTimeRange(e.target.value)}
              className="px-4 py-3 border border-white/10 rounded-lg bg-white/10 backdrop-blur-md text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent [&>option]:bg-gray-800"
            >
              <option value="24h">Last 24 Hours</option>
              <option value="7d">Last 7 Days</option>
              <option value="30d">Last 30 Days</option>
              <option value="90d">Last 90 Days</option>
            </select>
          </div>
        </div>
      </div>

      {/* Task Statistics Overview - Enhanced with Glassmorphism */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="relative overflow-hidden rounded-xl bg-white/5 backdrop-blur-md border border-white/10 hover:border-white/20 transition-all duration-300 animate-fade-in transform hover:scale-105 hover:shadow-xl">
          <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-br from-blue-500/30 to-indigo-500/30 rounded-full blur-2xl -translate-y-1/2 translate-x-1/2" />
          <div className="p-6 relative z-10">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-3xl font-bold text-blue-400">{taskStats.total.toLocaleString()}</p>
                <p className="text-sm text-gray-400">Total Tasks</p>
              </div>
              <div className="p-3 bg-gradient-to-br from-blue-500 to-indigo-500 rounded-xl">
                <ChartBarIcon className="h-8 w-8 text-white" />
              </div>
            </div>
          </div>
        </div>

        <div className="relative overflow-hidden rounded-xl bg-white/5 backdrop-blur-md border border-white/10 hover:border-white/20 transition-all duration-300 animate-fade-in transform hover:scale-105 hover:shadow-xl" style={{ animationDelay: '0.1s' }}>
          <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-br from-green-500/30 to-teal-500/30 rounded-full blur-2xl -translate-y-1/2 translate-x-1/2" />
          <div className="p-6 relative z-10">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-3xl font-bold text-green-400">{taskStats.completed.toLocaleString()}</p>
                <p className="text-sm text-gray-400">Completed</p>
              </div>
              <div className="p-3 bg-gradient-to-br from-green-500 to-teal-500 rounded-xl">
                <CheckCircleIcon className="h-8 w-8 text-white" />
              </div>
            </div>
          </div>
        </div>

        <div className="relative overflow-hidden rounded-xl bg-white/5 backdrop-blur-md border border-white/10 hover:border-white/20 transition-all duration-300 animate-fade-in transform hover:scale-105 hover:shadow-xl" style={{ animationDelay: '0.2s' }}>
          <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-br from-yellow-500/30 to-orange-500/30 rounded-full blur-2xl -translate-y-1/2 translate-x-1/2" />
          <div className="p-6 relative z-10">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-3xl font-bold text-yellow-400">{taskStats.pending.toLocaleString()}</p>
                <p className="text-sm text-gray-400">Pending</p>
              </div>
              <div className="p-3 bg-gradient-to-br from-yellow-500 to-orange-500 rounded-xl">
                <ClockIcon className="h-8 w-8 text-white" />
              </div>
            </div>
          </div>
        </div>

        <div className="relative overflow-hidden rounded-xl bg-white/5 backdrop-blur-md border border-white/10 hover:border-white/20 transition-all duration-300 animate-fade-in transform hover:scale-105 hover:shadow-xl" style={{ animationDelay: '0.3s' }}>
          <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-br from-red-500/30 to-pink-500/30 rounded-full blur-2xl -translate-y-1/2 translate-x-1/2" />
          <div className="p-6 relative z-10">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-3xl font-bold text-red-400">{taskStats.overdue.toLocaleString()}</p>
                <p className="text-sm text-gray-400">Overdue</p>
              </div>
              <div className="p-3 bg-gradient-to-br from-red-500 to-pink-500 rounded-xl">
                <ExclamationTriangleIcon className="h-8 w-8 text-white" />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Task Completion Rate - Enhanced with Glassmorphism */}
      <div className="relative overflow-hidden rounded-xl bg-white/5 backdrop-blur-md border border-white/10 animate-fade-in" style={{ animationDelay: '0.4s' }}>
        <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-blue-500/20 to-purple-500/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
        <div className="p-6 relative z-10">
          <div className="flex items-center gap-3 mb-6">
            <div className="p-2 bg-gradient-to-br from-blue-500 to-indigo-500 rounded-lg">
              <TrendingUpIcon className="h-5 w-5 text-white" />
            </div>
            <h3 className="text-xl font-semibold text-white">Task Completion Rate</h3>
          </div>
          <div className="flex items-center justify-between mb-4">
            <span className="text-lg font-medium text-gray-300">Overall Completion Rate</span>
            <span className="text-2xl font-bold text-blue-400">{taskStats.completionRate}%</span>
          </div>
          <div className="w-full bg-white/10 rounded-full h-4">
            <div
              className="bg-gradient-to-r from-blue-500 to-indigo-500 h-4 rounded-full transition-all duration-1000"
              style={{ width: `${taskStats.completionRate}%` }}
            ></div>
          </div>
        </div>
      </div>

      {/* Recent Tasks - Enhanced with Glassmorphism */}
      <div className="relative overflow-hidden rounded-xl bg-white/5 backdrop-blur-md border border-white/10 animate-fade-in" style={{ animationDelay: '0.5s' }}>
        <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-blue-500/20 to-cyan-500/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
        <div className="p-6 relative z-10">
          <div className="flex flex-row justify-between items-center mb-6">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-lg">
                <ClockIcon className="h-5 w-5 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-white">Recent Tasks</h3>
            </div>
            <button
              className="flex items-center gap-2 px-4 py-2 bg-white/10 border border-white/10 rounded-lg text-white hover:bg-white/20 transition-all duration-300"
              onClick={() => {
                const csvContent =
                  tasksCSVHeaders.map((h) => h.label).join(',') +
                  '\n' +
                  tasksCSVData.map((row) => Object.values(row).join(',')).join('\n');
                const blob = new Blob([csvContent], { type: 'text/csv' });
                const url = window.URL.createObjectURL(blob);
                const a = document.createElement('a');
                a.href = url;
                a.download = `fieldwisdom-tasks-${timeRange}.csv`;
                a.click();
                window.URL.revokeObjectURL(url);
              }}
            >
              <ArrowDownTrayIcon className="h-4 w-4" />
              Export CSV
            </button>
          </div>
          <div className="space-y-4">
            {recentTasks.map((task) => (
              <div
                key={task.id}
                className="group flex items-center justify-between p-4 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 hover:border-white/20 transition-all duration-300"
              >
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <h4 className="font-semibold text-white group-hover:text-blue-400 transition-colors">{task.title}</h4>
                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(task.status)}`}>
                      {task.status.replace('-', ' ')}
                    </span>
                    <span className={`text-xs font-medium ${getPriorityColor(task.priority)}`}>
                      {task.priority} priority
                    </span>
                  </div>
                  <div className="flex items-center gap-4 text-sm text-gray-400">
                    <span className="flex items-center gap-1">
                      <UserGroupIcon className="h-4 w-4" />
                      {task.technician}
                    </span>
                    <span>{task.location}</span>
                    <span>
                      {task.status === 'completed' ? 'Completed' : 'Due'}: {task.completedAt || task.dueDate}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Knowledge Contributions - Enhanced with Glassmorphism */}
      <div className="relative overflow-hidden rounded-xl bg-white/5 backdrop-blur-md border border-white/10 animate-fade-in" style={{ animationDelay: '0.6s' }}>
        <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-purple-500/20 to-pink-500/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
        <div className="p-6 relative z-10">
          <div className="flex flex-row justify-between items-center mb-6">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-gradient-to-br from-purple-500 to-pink-500 rounded-lg">
                <BookOpenIcon className="h-5 w-5 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-white">Knowledge Contributions</h3>
            </div>
            <button
              className="flex items-center gap-2 px-4 py-2 bg-white/10 border border-white/10 rounded-lg text-white hover:bg-white/20 transition-all duration-300"
              onClick={() => {
                const csvContent =
                  knowledgeCSVHeaders.map((h) => h.label).join(',') +
                  '\n' +
                  knowledgeCSVData.map((row) => Object.values(row).join(',')).join('\n');
                const blob = new Blob([csvContent], { type: 'text/csv' });
                const url = window.URL.createObjectURL(blob);
                const a = document.createElement('a');
                a.href = url;
                a.download = `fieldwisdom-knowledge-${timeRange}.csv`;
                a.click();
                window.URL.revokeObjectURL(url);
              }}
            >
              <ArrowDownTrayIcon className="h-4 w-4" />
              Export CSV
            </button>
          </div>
          
          {/* Knowledge Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
            <div className="text-center p-4 bg-white/5 rounded-xl border border-white/10">
              <p className="text-2xl font-bold text-blue-400">{knowledgeStats.totalContributions.toLocaleString()}</p>
              <p className="text-sm text-gray-400">Total Contributions</p>
            </div>
            <div className="text-center p-4 bg-white/5 rounded-xl border border-white/10">
              <p className="text-2xl font-bold text-green-400">{knowledgeStats.approvedArticles.toLocaleString()}</p>
              <p className="text-sm text-gray-400">Approved</p>
            </div>
            <div className="text-center p-4 bg-white/5 rounded-xl border border-white/10">
              <p className="text-2xl font-bold text-yellow-400">{knowledgeStats.pendingReviews.toLocaleString()}</p>
              <p className="text-sm text-gray-400">Pending Review</p>
            </div>
            <div className="text-center p-4 bg-white/5 rounded-xl border border-white/10">
              <p className="text-2xl font-bold text-purple-400">{knowledgeStats.totalViews.toLocaleString()}</p>
              <p className="text-sm text-gray-400">Total Views</p>
            </div>
          </div>

          {/* Recent Contributions */}
          <div className="space-y-4">
            {knowledgeContributions.map((contribution) => (
              <div
                key={contribution.id}
                className="group flex items-center justify-between p-4 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 hover:border-white/20 transition-all duration-300"
              >
                <div className="flex-1">
                  <h4 className="font-semibold text-white mb-2 group-hover:text-purple-400 transition-colors">{contribution.title}</h4>
                  <div className="flex items-center gap-4 text-sm text-gray-400">
                    <span>By {contribution.author}</span>
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-medium ${
                        contribution.status === 'approved'
                          ? 'text-green-400 bg-green-500/20'
                          : 'text-yellow-400 bg-yellow-500/20'
                      }`}
                    >
                      {contribution.status.replace('-', ' ')}
                    </span>
                    <span>{contribution.submittedAt}</span>
                  </div>
                </div>
                <div className="flex items-center gap-4 text-sm text-gray-400">
                  <span className="flex items-center gap-1">
                    <DocumentTextIcon className="h-4 w-4" />
                    {contribution.views} views
                  </span>
                  <span className="flex items-center gap-1">
                    <CheckCircleIcon className="h-4 w-4" />
                    {contribution.likes} likes
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default TaskMonitoring;
