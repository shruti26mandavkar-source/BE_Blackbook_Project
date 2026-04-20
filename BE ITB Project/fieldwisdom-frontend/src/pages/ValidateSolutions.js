import React, { useState } from 'react';
import {
  ClipboardDocumentCheckIcon,
  CheckCircleIcon,
  XCircleIcon,
  ClockIcon,
  UserIcon,
  DocumentTextIcon,
  ChatBubbleLeftRightIcon,
  ExclamationTriangleIcon,
} from '@heroicons/react/24/outline';

const ValidateSolutions = () => {
  const [solutions, setSolutions] = useState([
    {
      id: 'SOL-001',
      title: 'HVAC Compressor Replacement Protocol',
      submittedBy: 'Amit Singh',
      submittedDate: '2025-02-15',
      category: 'HVAC Repair',
      priority: 'high',
      status: 'pending',
      description: 'New protocol for replacing faulty compressors in split AC units. Includes safety checks and testing procedures.',
      steps: [
        'Turn off power supply and verify no voltage',
        'Recover refrigerant using recovery machine',
        'Remove faulty compressor and install new one',
        'Leak test all connections',
        'Evacuate system to proper vacuum level',
        'Charge with correct refrigerant amount',
        'Test system operation and verify cooling',
      ],
      tools: ['Multimeter', 'Refrigerant recovery machine', 'Vacuum pump', 'Manifold gauge', 'Leak detector'],
      approvalVotes: 3,
      rejectionVotes: 0,
      comments: [
        { user: 'Priya Sharma', text: 'This looks comprehensive. Good inclusion of safety steps.' },
        { user: 'Rajesh Patel', text: 'Consider adding step for checking electrical connections.' },
      ],
    },
    {
      id: 'SOL-002',
      title: 'Electrical Panel Upgrade Checklist',
      submittedBy: 'Priya Sharma',
      submittedDate: '2025-02-14',
      category: 'Electrical',
      priority: 'medium',
      status: 'approved',
      description: 'Standardized checklist for residential electrical panel upgrades to ensure code compliance.',
      steps: [
        'Conduct load calculation',
        'Obtain necessary permits',
        'Schedule utility disconnection',
        'Remove old panel and install new one',
        'Wire all circuits according to code',
        'Install proper grounding',
        'Schedule inspection',
      ],
      tools: ['Wire strippers', 'Multimeter', 'Torque wrench', 'Level', 'Conduit bender'],
      approvalVotes: 8,
      rejectionVotes: 1,
      comments: [
        { user: 'Amit Singh', text: 'Very thorough checklist. Should be mandatory for all upgrades.' },
      ],
    },
    {
      id: 'SOL-003',
      title: 'Plumbing Leak Detection Method',
      submittedBy: 'Rajesh Patel',
      submittedDate: '2025-02-13',
      category: 'Plumbing',
      priority: 'low',
      status: 'rejected',
      description: 'New method for detecting hidden water leaks using thermal imaging.',
      steps: [
        'Scan walls with thermal camera',
        'Identify temperature anomalies',
        'Mark potential leak areas',
        'Verify with moisture meter',
        'Document findings for repair',
      ],
      tools: ['Thermal imaging camera', 'Moisture meter', 'Flashlight'],
      approvalVotes: 2,
      rejectionVotes: 5,
      comments: [
        { user: 'Nisha Kumar', text: 'This method is too expensive for routine checks.' },
        { user: 'Amit Singh', text: 'Not cost-effective for our operations.' },
      ],
    },
  ]);

  const [filter, setFilter] = useState('all');
  const [selectedSolution, setSelectedSolution] = useState(null);

  const getStatusColor = (status) => {
    switch (status) {
      case 'approved':
        return 'bg-green-500/20 text-green-400 border-green-500/30';
      case 'rejected':
        return 'bg-red-500/20 text-red-400 border-red-500/30';
      case 'pending':
        return 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30';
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
        return 'text-blue-400 bg-blue-500/10 border-blue-500/20';
      default:
        return 'text-gray-400 bg-gray-500/10 border-gray-500/20';
    }
  };

  const handleApprove = (id) => {
    setSolutions(solutions.map(sol => 
      sol.id === id ? { ...sol, status: 'approved' } : sol
    ));
  };

  const handleReject = (id) => {
    setSolutions(solutions.map(sol => 
      sol.id === id ? { ...sol, status: 'rejected' } : sol
    ));
  };

  const filteredSolutions = solutions.filter(sol => {
    if (filter === 'all') return true;
    return sol.status === filter;
  });

  const stats = {
    total: solutions.length,
    pending: solutions.filter(s => s.status === 'pending').length,
    approved: solutions.filter(s => s.status === 'approved').length,
    rejected: solutions.filter(s => s.status === 'rejected').length,
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-black p-8">
      {/* Background Effects */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-green-500/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/4 left-1/4 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl"></div>
      </div>

      {/* Header */}
      <div className="relative z-10">
        <div className="flex items-center gap-3 mb-2">
          <div className="w-10 h-10 rounded-lg bg-gradient-to-r from-green-500 to-emerald-500 flex items-center justify-center shadow-lg shadow-green-500/30">
            <ClipboardDocumentCheckIcon className="h-6 w-6 text-white" />
          </div>
          <h1 className="text-3xl font-bold text-white">Validate Solutions</h1>
        </div>
        <p className="text-gray-400">Review and validate field solutions submitted by technicians</p>
      </div>

      {/* Stats Cards */}
      <div className="relative z-10 grid grid-cols-2 md:grid-cols-4 gap-4 mt-6">
        <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-xl p-4">
          <p className="text-gray-400 text-sm">Total Solutions</p>
          <p className="text-2xl font-bold text-white mt-1">{stats.total}</p>
        </div>
        <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-xl p-4">
          <p className="text-yellow-400 text-sm">Pending Review</p>
          <p className="text-2xl font-bold text-yellow-400 mt-1">{stats.pending}</p>
        </div>
        <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-xl p-4">
          <p className="text-green-400 text-sm">Approved</p>
          <p className="text-2xl font-bold text-green-400 mt-1">{stats.approved}</p>
        </div>
        <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-xl p-4">
          <p className="text-red-400 text-sm">Rejected</p>
          <p className="text-2xl font-bold text-red-400 mt-1">{stats.rejected}</p>
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="relative z-10 flex gap-2 mt-6">
        {['all', 'pending', 'approved', 'rejected'].map((status) => (
          <button
            key={status}
            onClick={() => setFilter(status)}
            className={`px-4 py-2 rounded-lg font-medium transition-all ${
              filter === status
                ? 'bg-gradient-to-r from-green-500 to-emerald-500 text-white shadow-lg shadow-green-500/30'
                : 'bg-white/5 text-gray-400 hover:bg-white/10 border border-white/10'
            }`}
          >
            {status.charAt(0).toUpperCase() + status.slice(1)}
          </button>
        ))}
      </div>

      {/* Solutions Grid */}
      <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-6 mt-6">
        {filteredSolutions.map((solution) => (
          <div
            key={solution.id}
            className="bg-white/5 backdrop-blur-md border border-white/10 rounded-xl overflow-hidden hover:border-green-500/30 transition-all"
          >
            {/* Card Header */}
            <div className="bg-gradient-to-r from-green-500/10 to-emerald-500/10 border-b border-white/10 px-6 py-4">
              <div className="flex items-start justify-between">
                <div>
                  <h3 className="text-lg font-semibold text-white">{solution.title}</h3>
                  <p className="text-gray-400 text-sm mt-1">{solution.id}</p>
                </div>
                <div className="flex gap-2">
                  <span className={`px-3 py-1 rounded-full text-xs font-medium border ${getStatusColor(solution.status)}`}>
                    {solution.status.toUpperCase()}
                  </span>
                </div>
              </div>
            </div>

            {/* Card Content */}
            <div className="p-6 space-y-4">
              {/* Meta Info */}
              <div className="flex flex-wrap gap-4 text-sm">
                <div className="flex items-center gap-2 text-gray-400">
                  <UserIcon className="h-4 w-4" />
                  {solution.submittedBy}
                </div>
                <div className="flex items-center gap-2 text-gray-400">
                  <ClockIcon className="h-4 w-4" />
                  {solution.submittedDate}
                </div>
                <div className={`px-2 py-0.5 rounded text-xs font-medium border ${getPriorityColor(solution.priority)}`}>
                  {solution.priority.toUpperCase()}
                </div>
              </div>

              {/* Description */}
              <p className="text-gray-300 text-sm">{solution.description}</p>

              {/* Steps Preview */}
              <div>
                <p className="text-gray-400 text-xs mb-2">Steps ({solution.steps.length})</p>
                <div className="flex flex-wrap gap-1">
                  {solution.steps.slice(0, 3).map((step, idx) => (
                    <span key={idx} className="px-2 py-1 bg-white/5 rounded text-xs text-gray-300">
                      {idx + 1}. {step.substring(0, 30)}...
                    </span>
                  ))}
                  {solution.steps.length > 3 && (
                    <span className="px-2 py-1 text-xs text-gray-500">
                      +{solution.steps.length - 3} more
                    </span>
                  )}
                </div>
              </div>

              {/* Votes */}
              <div className="flex gap-4 text-sm">
                <div className="flex items-center gap-1 text-green-400">
                  <CheckCircleIcon className="h-4 w-4" />
                  {solution.approvalVotes} approve
                </div>
                <div className="flex items-center gap-1 text-red-400">
                  <XCircleIcon className="h-4 w-4" />
                  {solution.rejectionVotes} reject
                </div>
              </div>

              {/* Actions */}
              {solution.status === 'pending' && (
                <div className="flex gap-3 pt-4 border-t border-white/10">
                  <button
                    onClick={() => handleApprove(solution.id)}
                    className="flex-1 flex items-center justify-center gap-2 py-2 px-4 bg-gradient-to-r from-green-500 to-emerald-500 text-white rounded-lg font-medium hover:shadow-lg hover:shadow-green-500/30 transition-all"
                  >
                    <CheckCircleIcon className="h-5 w-5" /> Approve
                  </button>
                  <button
                    onClick={() => handleReject(solution.id)}
                    className="flex-1 flex items-center justify-center gap-2 py-2 px-4 bg-gradient-to-r from-red-500 to-rose-500 text-white rounded-lg font-medium hover:shadow-lg hover:shadow-red-500/30 transition-all"
                  >
                    <XCircleIcon className="h-5 w-5" /> Reject
                  </button>
                  <button
                    onClick={() => setSelectedSolution(solution)}
                    className="py-2 px-4 bg-white/10 text-gray-300 rounded-lg font-medium hover:bg-white/20 transition-all"
                  >
                    <ChatBubbleLeftRightIcon className="h-5 w-5" />
                  </button>
                </div>
              )}

              {/* Comments Preview */}
              {solution.comments.length > 0 && (
                <div className="pt-4 border-t border-white/10">
                  <p className="text-gray-400 text-xs mb-2">Comments ({solution.comments.length})</p>
                  {solution.comments.map((comment, idx) => (
                    <div key={idx} className="bg-white/5 rounded-lg p-3 mb-2">
                      <p className="text-green-400 text-xs font-medium">{comment.user}</p>
                      <p className="text-gray-300 text-sm">{comment.text}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Empty State */}
      {filteredSolutions.length === 0 && (
        <div className="relative z-10 text-center py-12">
          <ExclamationTriangleIcon className="h-16 w-16 text-gray-600 mx-auto mb-4" />
          <p className="text-gray-400 text-lg">No solutions found</p>
          <p className="text-gray-500 text-sm">Try changing the filter criteria</p>
        </div>
      )}
    </div>
  );
};

export default ValidateSolutions;
