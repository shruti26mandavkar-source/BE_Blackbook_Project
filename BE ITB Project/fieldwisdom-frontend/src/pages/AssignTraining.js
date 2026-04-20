import React, { useState } from 'react';
import {
  AcademicCapIcon,
  UserGroupIcon,
  CheckCircleIcon,
  ClipboardDocumentListIcon,
  CalendarIcon,
  ChevronDownIcon,
  XMarkIcon,
  ClockIcon,
  ChartBarIcon,
} from '@heroicons/react/24/outline';

const AssignTraining = () => {
  const [view, setView] = useState('assign'); // assign or history
  const [formData, setFormData] = useState({
    technicians: [],
    module: '',
    deadline: '',
    priority: 'medium',
    notes: '',
  });

  const [assignments] = useState([
    {
      id: 'ASSIGN-001',
      technician: 'Amit Singh',
      module: 'Advanced Troubleshooting',
      assignedDate: '2025-02-10',
      deadline: '2025-02-24',
      status: 'in-progress',
      progress: 65,
      priority: 'high',
    },
    {
      id: 'ASSIGN-002',
      technician: 'Priya Sharma',
      module: 'Electrical Safety Fundamentals',
      assignedDate: '2025-02-08',
      deadline: '2025-02-20',
      status: 'completed',
      progress: 100,
      priority: 'medium',
    },
    {
      id: 'ASSIGN-003',
      technician: 'Rajesh Patel',
      module: 'HVAC System Maintenance',
      assignedDate: '2025-02-12',
      deadline: '2025-03-02',
      status: 'not-started',
      progress: 0,
      priority: 'medium',
    },
    {
      id: 'ASSIGN-004',
      technician: 'Nisha Kumar',
      module: 'Fire Safety & Emergency Response',
      assignedDate: '2025-02-15',
      deadline: '2025-02-28',
      status: 'in-progress',
      progress: 30,
      priority: 'critical',
    },
  ]);

  const technicians = [
    { id: 1, name: 'Amit Singh', role: 'Junior Technician', skills: 'HVAC, Electrical' },
    { id: 2, name: 'Priya Sharma', role: 'Junior Technician', skills: 'Plumbing, Safety' },
    { id: 3, name: 'Rajesh Patel', role: 'Junior Technician', skills: 'Mechanical' },
    { id: 4, name: 'Nisha Kumar', role: 'Junior Technician', skills: 'Electrical, Safety' },
  ];

  const modules = [
    'Advanced Troubleshooting',
    'Electrical Safety Fundamentals',
    'HVAC System Maintenance',
    'Fire Safety & Emergency Response',
    'Plumbing Systems & Repairs',
    'Leadership & Team Management',
  ];

  const handleTechnicianToggle = (technicianName) => {
    setFormData((prev) => ({
      ...prev,
      technicians: prev.technicians.includes(technicianName)
        ? prev.technicians.filter((t) => t !== technicianName)
        : [...prev.technicians, technicianName],
    }));
  };

  const handleSubmit = () => {
    alert(
      `Training assigned to ${formData.technicians.length} technician(s) for "${formData.module}"`
    );
    setFormData({
      technicians: [],
      module: '',
      deadline: '',
      priority: 'medium',
      notes: '',
    });
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'completed':
        return 'bg-green-500/20 text-green-400 border-green-500/30';
      case 'in-progress':
        return 'bg-blue-500/20 text-blue-400 border-blue-500/30';
      case 'not-started':
        return 'bg-gray-500/20 text-gray-400 border-gray-500/30';
      default:
        return 'bg-gray-500/20 text-gray-400 border-gray-500/30';
    }
  };

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'critical':
        return 'text-red-400 bg-red-500/10 border-red-500/20';
      case 'high':
        return 'text-orange-400 bg-orange-500/10 border-orange-500/20';
      case 'medium':
        return 'text-yellow-400 bg-yellow-500/10 border-yellow-500/20';
      case 'low':
        return 'text-green-400 bg-green-500/10 border-green-500/20';
      default:
        return 'text-gray-400 bg-gray-500/10 border-gray-500/20';
    }
  };

  const stats = {
    total: assignments.length,
    completed: assignments.filter(a => a.status === 'completed').length,
    inProgress: assignments.filter(a => a.status === 'in-progress').length,
    notStarted: assignments.filter(a => a.status === 'not-started').length,
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-black p-8">
      {/* Background Effects */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-indigo-500/10 rounded-full blur-3xl"></div>
      </div>

      {/* Header */}
      <div className="relative z-10">
        <div className="flex items-center gap-3 mb-2">
          <div className="w-10 h-10 rounded-lg bg-gradient-to-r from-blue-500 to-indigo-500 flex items-center justify-center shadow-lg shadow-blue-500/30">
            <AcademicCapIcon className="h-6 w-6 text-white" />
          </div>
          <h1 className="text-3xl font-bold text-white">Assign Training</h1>
        </div>
        <p className="text-gray-400">Assign training modules to junior technicians for skill development</p>
      </div>

      {/* Stats Cards */}
      <div className="relative z-10 grid grid-cols-2 md:grid-cols-4 gap-4 mt-6">
        <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-xl p-4">
          <div className="flex items-center gap-2 text-gray-400 text-sm">
            <ChartBarIcon className="h-4 w-4" /> Total
          </div>
          <p className="text-2xl font-bold text-white mt-1">{stats.total}</p>
        </div>
        <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-xl p-4">
          <div className="flex items-center gap-2 text-blue-400 text-sm">
            <ClockIcon className="h-4 w-4" /> In Progress
          </div>
          <p className="text-2xl font-bold text-blue-400 mt-1">{stats.inProgress}</p>
        </div>
        <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-xl p-4">
          <div className="flex items-center gap-2 text-green-400 text-sm">
            <CheckCircleIcon className="h-4 w-4" /> Completed
          </div>
          <p className="text-2xl font-bold text-green-400 mt-1">{stats.completed}</p>
        </div>
        <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-xl p-4">
          <div className="flex items-center gap-2 text-gray-400 text-sm">
            <ClipboardDocumentListIcon className="h-4 w-4" /> Not Started
          </div>
          <p className="text-2xl font-bold text-gray-400 mt-1">{stats.notStarted}</p>
        </div>
      </div>

      {/* View Tabs */}
      <div className="relative z-10 flex gap-2 mt-6">
        <button
          onClick={() => setView('assign')}
          className={`px-4 py-2 rounded-lg font-medium transition-all ${
            view === 'assign'
              ? 'bg-gradient-to-r from-blue-500 to-indigo-500 text-white shadow-lg shadow-blue-500/30'
              : 'bg-white/5 text-gray-400 hover:bg-white/10 border border-white/10'
          }`}
        >
          Assign New
        </button>
        <button
          onClick={() => setView('history')}
          className={`px-4 py-2 rounded-lg font-medium transition-all ${
            view === 'history'
              ? 'bg-gradient-to-r from-blue-500 to-indigo-500 text-white shadow-lg shadow-blue-500/30'
              : 'bg-white/5 text-gray-400 hover:bg-white/10 border border-white/10'
          }`}
        >
          Assignment History
        </button>
      </div>

      {/* Assign Training Form */}
      {view === 'assign' && (
        <div className="relative z-10 mt-6 bg-white/5 backdrop-blur-md border border-white/10 rounded-xl overflow-hidden">
          {/* Form Header */}
          <div className="bg-gradient-to-r from-blue-500/20 to-indigo-500/20 border-b border-white/10 px-6 py-4">
            <h2 className="text-xl font-semibold text-white">Create New Training Assignment</h2>
            <p className="text-gray-400 text-sm mt-1">Select module, technicians, and set deadline</p>
          </div>

          {/* Form Content */}
          <div className="p-6 space-y-6">
            {/* Module Selection */}
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Training Module <span className="text-red-400">*</span>
              </label>
              <select
                value={formData.module}
                onChange={(e) => setFormData((prev) => ({ ...prev, module: e.target.value }))}
                className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none text-white"
              >
                <option value="" className="bg-gray-800">Select a module</option>
                {modules.map((mod) => (
                  <option key={mod} value={mod} className="bg-gray-800">
                    {mod}
                  </option>
                ))}
              </select>
            </div>

            {/* Technician Selection */}
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-3">
                Select Technicians <span className="text-red-400">*</span>
              </label>
              <div className="space-y-2 bg-white/5 rounded-lg border border-white/10 p-4">
                {technicians.map((tech) => (
                  <label 
                    key={tech.id} 
                    className="flex items-center gap-3 cursor-pointer hover:bg-white/5 p-3 rounded-lg transition-all"
                  >
                    <input
                      type="checkbox"
                      checked={formData.technicians.includes(tech.name)}
                      onChange={() => handleTechnicianToggle(tech.name)}
                      className="w-5 h-5 rounded border-gray-600 bg-white/5 text-blue-500 focus:ring-blue-500 focus:ring-offset-0 cursor-pointer"
                    />
                    <div className="flex-1">
                      <p className="font-medium text-white">{tech.name}</p>
                      <p className="text-xs text-gray-400">{tech.role} • {tech.skills}</p>
                    </div>
                    <UserGroupIcon className="h-5 w-5 text-gray-500" />
                  </label>
                ))}
              </div>
              {formData.technicians.length > 0 && (
                <div className="mt-3 flex flex-wrap gap-2">
                  {formData.technicians.map((tech) => (
                    <div
                      key={tech}
                      className="flex items-center gap-2 bg-blue-500/20 text-blue-300 px-3 py-1.5 rounded-full text-sm border border-blue-500/30"
                    >
                      {tech}
                      <button
                        onClick={() => handleTechnicianToggle(tech)}
                        className="hover:text-white transition-colors"
                      >
                        <XMarkIcon className="h-4 w-4" />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Deadline and Priority */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Deadline <span className="text-red-400">*</span>
                </label>
                <div className="relative">
                  <CalendarIcon className="h-5 w-5 absolute left-3 top-3 text-gray-400" />
                  <input
                    type="date"
                    value={formData.deadline}
                    onChange={(e) => setFormData((prev) => ({ ...prev, deadline: e.target.value }))}
                    className="w-full pl-10 pr-4 py-3 bg-white/5 border border-white/10 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none text-white"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Priority <span className="text-red-400">*</span>
                </label>
                <select
                  value={formData.priority}
                  onChange={(e) => setFormData((prev) => ({ ...prev, priority: e.target.value }))}
                  className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none text-white"
                >
                  <option value="low" className="bg-gray-800">Low</option>
                  <option value="medium" className="bg-gray-800">Medium</option>
                  <option value="high" className="bg-gray-800">High</option>
                  <option value="critical" className="bg-gray-800">Critical</option>
                </select>
              </div>
            </div>

            {/* Notes */}
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Assignment Notes
              </label>
              <textarea
                value={formData.notes}
                onChange={(e) => setFormData((prev) => ({ ...prev, notes: e.target.value }))}
                rows="3"
                placeholder="Add any specific instructions or notes for this training assignment..."
                className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none text-white placeholder-gray-500 resize-none"
              />
            </div>

            {/* Submit Button */}
            <div className="flex gap-3 pt-4 border-t border-white/10">
              <button
                onClick={handleSubmit}
                disabled={!formData.module || formData.technicians.length === 0 || !formData.deadline}
                className="flex-1 flex items-center justify-center gap-2 py-3 px-4 rounded-lg bg-gradient-to-r from-blue-500 to-indigo-500 text-white font-bold hover:shadow-lg hover:shadow-blue-500/30 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
              >
                <AcademicCapIcon className="h-5 w-5" />
                Assign Training
              </button>
              <button
                onClick={() =>
                  setFormData({
                    technicians: [],
                    module: '',
                    deadline: '',
                    priority: 'medium',
                    notes: '',
                  })
                }
                className="py-3 px-6 rounded-lg border border-white/20 text-gray-300 font-medium hover:bg-white/10 transition-all"
              >
                Clear
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Assignment History */}
      {view === 'history' && (
        <div className="relative z-10 space-y-4 mt-6">
          {assignments.map((assignment) => (
            <div 
              key={assignment.id}
              className="bg-white/5 backdrop-blur-md border border-white/10 rounded-xl overflow-hidden hover:border-blue-500/30 transition-all"
            >
              <div className="p-6">
                <div className="space-y-4">
                  {/* Header */}
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <UserGroupIcon className="h-5 w-5 text-blue-400" />
                        <h3 className="text-lg font-semibold text-white">{assignment.technician}</h3>
                      </div>
                      <p className="text-gray-400">{assignment.module}</p>
                    </div>
                    <div className="flex gap-2">
                      <span
                        className={`px-3 py-1 rounded-full text-xs font-medium border ${getStatusColor(assignment.status)}`}
                      >
                        {assignment.status.split('-').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ')}
                      </span>
                      <span className={`px-3 py-1 rounded-full text-xs font-medium border ${getPriorityColor(assignment.priority)}`}>
                        {assignment.priority.toUpperCase()}
                      </span>
                    </div>
                  </div>

                  {/* Progress */}
                  <div>
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-sm font-medium text-gray-300">Progress</span>
                      <span className="text-sm font-semibold text-white">{assignment.progress}%</span>
                    </div>
                    <div className="w-full bg-gray-700/50 rounded-full h-2">
                      <div
                        className="bg-gradient-to-r from-blue-500 to-indigo-500 h-2 rounded-full transition-all"
                        style={{ width: `${assignment.progress}%` }}
                      />
                    </div>
                  </div>

                  {/* Dates */}
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                    <div className="bg-white/5 rounded-lg p-3 border border-white/10">
                      <p className="text-gray-500 text-xs">Assigned</p>
                      <p className="font-medium text-white text-sm">{assignment.assignedDate}</p>
                    </div>
                    <div className="bg-white/5 rounded-lg p-3 border border-white/10">
                      <p className="text-gray-500 text-xs">Deadline</p>
                      <p className="font-medium text-white text-sm">{assignment.deadline}</p>
                    </div>
                    <div className="bg-white/5 rounded-lg p-3 border border-white/10">
                      <p className="text-gray-500 text-xs">Days Remaining</p>
                      <p className="font-medium text-blue-400 text-sm">12 days</p>
                    </div>
                    <div className="bg-white/5 rounded-lg p-3 border border-white/10">
                      <p className="text-gray-500 text-xs">Assignment ID</p>
                      <p className="font-medium text-gray-400 text-sm">{assignment.id}</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default AssignTraining;
