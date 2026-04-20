import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  CheckCircleIcon,
  ClockIcon,
  MapPinIcon,
  UserIcon,
  CalendarIcon,
  CheckIcon,
} from '@heroicons/react/24/outline';

const AssignedTasks = () => {
  const [activeTab, setActiveTab] = useState('all');
  const [tasks] = useState([
    {
      id: 'TASK-001',
      title: 'Electrical Panel Inspection',
      description: 'Inspect and test electrical panel at District Hospital',
      status: 'in-progress',
      priority: 'high',
      assignedBy: 'Rajesh Kumar',
      location: 'District Hospital, Ward A',
      dueDate: '2025-02-17',
      estimatedHours: 2,
      progress: 65,
      checklist: [
        { item: 'Visual inspection of panel', completed: true },
        { item: 'Voltage testing', completed: true },
        { item: 'Document readings', completed: false },
      ],
    },
    {
      id: 'TASK-002',
      title: 'HVAC System Maintenance',
      description: 'Perform routine maintenance on HVAC system',
      status: 'pending',
      priority: 'medium',
      assignedBy: 'Priya Sharma',
      location: 'City Hospital, ICU Section',
      dueDate: '2025-02-18',
      estimatedHours: 3,
      progress: 0,
      checklist: [
        { item: 'Filter replacement', completed: false },
        { item: 'Coolant check', completed: false },
        { item: 'System test', completed: false },
      ],
    },
    {
      id: 'TASK-003',
      title: 'Plumbing Repair - Water Leak',
      description: 'Fix water leak in east wing corridors',
      status: 'completed',
      priority: 'high',
      assignedBy: 'Arun Patel',
      location: 'City Hospital, East Wing',
      dueDate: '2025-02-14',
      estimatedHours: 1.5,
      progress: 100,
      checklist: [
        { item: 'Locate leak source', completed: true },
        { item: 'Replace damaged pipe', completed: true },
        { item: 'Test for leaks', completed: true },
      ],
    },
    {
      id: 'TASK-004',
      title: 'Safety Equipment Check',
      description: 'Inspect all emergency equipment and devices',
      status: 'in-progress',
      priority: 'critical',
      assignedBy: 'Rajesh Kumar',
      location: 'City Hospital, All Departments',
      dueDate: '2025-02-19',
      estimatedHours: 4,
      progress: 40,
      checklist: [
        { item: 'Emergency lights check', completed: true },
        { item: 'Fire extinguisher inspection', completed: false },
        { item: 'First aid kit verification', completed: false },
        { item: 'Document findings', completed: false },
      ],
    },
  ]);

  const getStatusColor = (status) => {
    switch (status) {
      case 'completed':
        return 'bg-green-500/20 text-green-300 border-green-500/30';
      case 'in-progress':
        return 'bg-blue-500/20 text-blue-300 border-blue-500/30';
      case 'pending':
        return 'bg-yellow-500/20 text-yellow-300 border-yellow-500/30';
      default:
        return 'bg-gray-500/20 text-gray-300 border-gray-500/30';
    }
  };

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'critical':
        return 'text-red-400 bg-red-500/20';
      case 'high':
        return 'text-orange-400 bg-orange-500/20';
      case 'medium':
        return 'text-yellow-400 bg-yellow-500/20';
      case 'low':
        return 'text-green-400 bg-green-500/20';
      default:
        return 'text-gray-400 bg-gray-500/20';
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'completed':
        return <CheckCircleIcon className="h-5 w-5 text-green-400" />;
      case 'in-progress':
        return <ClockIcon className="h-5 w-5 text-blue-400 animate-pulse" />;
      case 'pending':
        return <ClockIcon className="h-5 w-5 text-yellow-400" />;
      default:
        return <ClockIcon className="h-5 w-5 text-gray-400" />;
    }
  };

  const filteredTasks = activeTab === 'all' 
    ? tasks 
    : tasks.filter((t) => t.status === activeTab);

  const stats = {
    total: tasks.length,
    completed: tasks.filter((t) => t.status === 'completed').length,
    inProgress: tasks.filter((t) => t.status === 'in-progress').length,
    pending: tasks.filter((t) => t.status === 'pending').length,
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-black">
      {/* Background Effects */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-violet-500/10 rounded-full blur-3xl"></div>
      </div>

      {/* Navigation */}
      <nav className="fixed top-0 w-full z-40 bg-black/30 backdrop-blur-md border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex justify-between items-center">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-gradient-to-r from-blue-500 to-violet-500 flex items-center justify-center shadow-lg">
                <span className="text-white font-bold text-lg">FW</span>
              </div>
              <h1 className="text-2xl font-bold text-white">FieldWisdom</h1>
            </div>
            <Link
              to="/dashboard"
              className="px-6 py-2 rounded-lg border border-white/30 text-white hover:bg-white/10 transition-all duration-300"
            >
              Dashboard
            </Link>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <div className="relative z-10 pt-24 pb-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-2">
            <CheckCircleIcon className="h-8 w-8 text-blue-400" />
            <h1 className="text-3xl font-bold text-white">Assigned Tasks</h1>
          </div>
          <p className="text-gray-400">View and manage all assigned maintenance and service tasks</p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-6">
            <div className="text-center">
              <div className="text-3xl font-bold text-blue-400">{stats.total}</div>
              <div className="text-sm text-gray-400 mt-1">Total Tasks</div>
            </div>
          </div>
          <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-6">
            <div className="text-center">
              <div className="text-3xl font-bold text-green-400">{stats.completed}</div>
              <div className="text-sm text-gray-400 mt-1">Completed</div>
            </div>
          </div>
          <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-6">
            <div className="text-center">
              <div className="text-3xl font-bold text-blue-400">{stats.inProgress}</div>
              <div className="text-sm text-gray-400 mt-1">In Progress</div>
            </div>
          </div>
          <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-6">
            <div className="text-center">
              <div className="text-3xl font-bold text-yellow-400">{stats.pending}</div>
              <div className="text-sm text-gray-400 mt-1">Pending</div>
            </div>
          </div>
        </div>

        {/* Filter Tabs */}
        <div className="flex flex-wrap gap-2 mb-8">
          {['all', 'pending', 'in-progress', 'completed'].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-4 py-2 rounded-lg font-medium transition-all duration-300 ${
                activeTab === tab
                  ? 'bg-gradient-to-r from-blue-500 to-violet-500 text-white shadow-lg shadow-blue-500/30'
                  : 'bg-white/10 text-gray-300 hover:bg-white/20 border border-white/10'
              }`}
            >
              {tab.charAt(0).toUpperCase() + tab.slice(1).replace('-', ' ')}
            </button>
          ))}
        </div>

        {/* Tasks List */}
        <div className="space-y-4">
          {filteredTasks.map((task) => (
            <div 
              key={task.id} 
              className="bg-white/5 backdrop-blur-md border border-white/10 rounded-xl p-6 hover:bg-white/10 transition-all duration-300"
            >
              <div className="space-y-4">
                {/* Header */}
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      {getStatusIcon(task.status)}
                      <h3 className="text-lg font-semibold text-white">{task.title}</h3>
                    </div>
                    <p className="text-gray-400 text-sm">{task.description}</p>
                    <p className="text-gray-500 text-xs mt-1">{task.id}</p>
                  </div>
                  <div className="flex gap-2 ml-4">
                    <span className={`px-3 py-1 rounded-full text-xs font-medium border ${getStatusColor(task.status)}`}>
                      {task.status.charAt(0).toUpperCase() + task.status.slice(1).replace('-', ' ')}
                    </span>
                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${getPriorityColor(task.priority)}`}>
                      {task.priority.toUpperCase()}
                    </span>
                  </div>
                </div>

                {/* Progress Bar */}
                <div>
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-sm font-medium text-gray-300">Progress</span>
                    <span className="text-sm font-semibold text-white">{task.progress}%</span>
                  </div>
                  <div className="w-full bg-white/10 rounded-full h-2">
                    <div
                      className="bg-gradient-to-r from-blue-500 to-violet-500 h-2 rounded-full transition-all"
                      style={{ width: `${task.progress}%` }}
                    />
                  </div>
                </div>

                {/* Details Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                  {/* Assigned By */}
                  <div className="flex items-start gap-3">
                    <UserIcon className="h-5 w-5 text-gray-500 flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="text-xs text-gray-500">Assigned By</p>
                      <p className="text-sm font-medium text-gray-200">{task.assignedBy}</p>
                    </div>
                  </div>

                  {/* Location */}
                  <div className="flex items-start gap-3">
                    <MapPinIcon className="h-5 w-5 text-gray-500 flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="text-xs text-gray-500">Location</p>
                      <p className="text-sm font-medium text-gray-200">{task.location}</p>
                    </div>
                  </div>

                  {/* Due Date */}
                  <div className="flex items-start gap-3">
                    <CalendarIcon className="h-5 w-5 text-gray-500 flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="text-xs text-gray-500">Due Date</p>
                      <p className="text-sm font-medium text-gray-200">{task.dueDate}</p>
                    </div>
                  </div>

                  {/* Estimated Time */}
                  <div className="flex items-start gap-3">
                    <ClockIcon className="h-5 w-5 text-gray-500 flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="text-xs text-gray-500">Est. Hours</p>
                      <p className="text-sm font-medium text-gray-200">{task.estimatedHours} hrs</p>
                    </div>
                  </div>
                </div>

                {/* Checklist */}
                {task.checklist.length > 0 && (
                  <div className="bg-white/5 rounded-lg p-4 border border-white/10">
                    <h4 className="font-semibold text-white mb-3 text-sm">Task Checklist</h4>
                    <div className="space-y-2">
                      {task.checklist.map((check, idx) => (
                        <div key={idx} className="flex items-center gap-2">
                          <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                            check.completed 
                              ? 'bg-green-500 border-green-500' 
                              : 'border-gray-500'
                          }`}>
                            {check.completed && <CheckIcon className="w-3 h-3 text-white" />}
                          </div>
                          <span className={`text-sm ${check.completed ? 'line-through text-gray-500' : 'text-gray-300'}`}>
                            {check.item}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Action Buttons */}
                {task.status !== 'completed' && (
                  <div className="flex gap-3 pt-2">
                    <button className="flex-1 py-2 px-4 rounded-lg bg-gradient-to-r from-blue-500 to-violet-500 text-white font-medium hover:shadow-lg hover:shadow-blue-500/30 transition-all duration-300">
                      Continue Task
                    </button>
                    <button className="flex-1 py-2 px-4 rounded-lg border border-white/20 text-white font-medium hover:bg-white/10 transition-all duration-300">
                      View Details
                    </button>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default AssignedTasks;
