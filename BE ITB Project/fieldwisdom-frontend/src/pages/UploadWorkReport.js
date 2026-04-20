import React, { useState } from 'react';
import {
  DocumentArrowUpIcon,
  DocumentTextIcon,
  ClipboardDocumentIcon,
  CheckCircleIcon,
  PhotoIcon,
  PaperClipIcon,
  CalendarIcon,
  ClockIcon,
  ExclamationTriangleIcon,
} from '@heroicons/react/24/outline';

const UploadWorkReport = () => {
  const [activeTab, setActiveTab] = useState('new');
  const [formData, setFormData] = useState({
    taskId: '',
    dateCompleted: '',
    timeSpent: '',
    summary: '',
    issuesEncountered: false,
    issuesDescription: '',
    notes: '',
    files: [],
  });

  const [reports] = useState([
    {
      id: 'REPORT-001',
      taskId: 'TASK-003',
      taskName: 'Plumbing Repair - Water Leak',
      dateSubmitted: '2025-02-14',
      status: 'approved',
      timeSpent: 1.5,
      summary: 'Successfully located and fixed water leak in east wing corridor. Replaced damaged copper piping with PVC alternatives.',
      issues: false,
      attachments: 3,
      approvedBy: 'Rajesh Kumar',
      approvalDate: '2025-02-14',
    },
    {
      id: 'REPORT-002',
      taskId: 'TASK-001',
      taskName: 'Electrical Panel Inspection',
      dateSubmitted: '2025-02-17',
      status: 'pending-review',
      timeSpent: 1.5,
      summary: 'Completed visual inspection and voltage testing. All readings within acceptable range. Final documentation in progress.',
      issues: false,
      attachments: 5,
    },
    {
      id: 'REPORT-003',
      taskId: 'TASK-005',
      taskName: 'Emergency Light Installation',
      dateSubmitted: '2025-02-16',
      status: 'revision-needed',
      timeSpent: 2,
      summary: 'Installed emergency lighting in corridor section A. Missing detailed specifications on lamp specifications.',
      issues: true,
      issuesDescription: 'Power supply intermittent during final testing - required additional troubleshooting',
      attachments: 4,
      revisionNotes: 'Please provide lamp model numbers and wattage specifications.',
    },
  ]);

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
  };

  const handleFileChange = (e) => {
    const files = Array.from(e.target.files);
    setFormData((prev) => ({
      ...prev,
      files: [...prev.files, ...files],
    }));
  };

  const removeFile = (index) => {
    setFormData((prev) => ({
      ...prev,
      files: prev.files.filter((_, i) => i !== index),
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Work report submitted successfully! Your report will be reviewed by the team.');
    setFormData({
      taskId: '',
      dateCompleted: '',
      timeSpent: '',
      summary: '',
      issuesEncountered: false,
      issuesDescription: '',
      notes: '',
      files: [],
    });
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'approved':
        return 'bg-green-500/20 text-green-300 border-green-500/30';
      case 'pending-review':
        return 'bg-blue-500/20 text-blue-300 border-blue-500/30';
      case 'revision-needed':
        return 'bg-yellow-500/20 text-yellow-300 border-yellow-500/30';
      case 'rejected':
        return 'bg-red-500/20 text-red-300 border-red-500/30';
      default:
        return 'bg-gray-500/20 text-gray-300 border-gray-500/30';
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'approved':
        return <CheckCircleIcon className="h-5 w-5 text-green-400" />;
      case 'pending-review':
        return <ClockIcon className="h-5 w-5 text-blue-400" />;
      case 'revision-needed':
        return <ExclamationTriangleIcon className="h-5 w-5 text-yellow-400" />;
      default:
        return <DocumentTextIcon className="h-5 w-5 text-gray-400" />;
    }
  };

  const approvedReports = reports.filter((r) => r.status === 'approved').length;
  const pendingReports = reports.filter((r) => r.status === 'pending-review').length;

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-black p-8">
      {/* Background Effects */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-indigo-500/10 rounded-full blur-3xl"></div>
      </div>

      {/* Header */}
      <div className="relative z-10">
        <div className="flex items-center gap-3 mb-2">
          <DocumentArrowUpIcon className="h-8 w-8 text-purple-400" />
          <h1 className="text-3xl font-bold text-white">Upload Work Report</h1>
        </div>
        <p className="text-gray-400">Submit detailed reports of completed maintenance and service tasks</p>
      </div>

      {/* Stats */}
      <div className="relative z-10 grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
        <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-xl p-6">
          <div className="text-center">
            <div className="text-3xl font-bold text-green-400">{approvedReports}</div>
            <div className="text-sm text-gray-400 mt-1">Approved</div>
          </div>
        </div>
        <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-xl p-6">
          <div className="text-center">
            <div className="text-3xl font-bold text-blue-400">{pendingReports}</div>
            <div className="text-sm text-gray-400 mt-1">Under Review</div>
          </div>
        </div>
        <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-xl p-6">
          <div className="text-center">
            <div className="text-3xl font-bold text-gray-300">{reports.length}</div>
            <div className="text-sm text-gray-400 mt-1">Total Reports</div>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="relative z-10 flex gap-2 mt-6">
        <button
          onClick={() => setActiveTab('new')}
          className={`px-4 py-2 rounded-lg font-medium transition-all duration-300 ${
            activeTab === 'new'
              ? 'bg-gradient-to-r from-purple-500 to-indigo-500 text-white shadow-lg shadow-purple-500/30'
              : 'bg-white/10 text-gray-300 hover:bg-white/20 border border-white/10'
          }`}
        >
          New Report
        </button>
        <button
          onClick={() => setActiveTab('history')}
          className={`px-4 py-2 rounded-lg font-medium transition-all duration-300 ${
            activeTab === 'history'
              ? 'bg-gradient-to-r from-purple-500 to-indigo-500 text-white shadow-lg shadow-purple-500/30'
              : 'bg-white/10 text-gray-300 hover:bg-white/20 border border-white/10'
          }`}
        >
          Report History
        </button>
      </div>

      {/* New Report Form */}
      {activeTab === 'new' && (
        <div className="relative z-10 bg-white/5 backdrop-blur-md border border-white/10 rounded-xl p-6 mt-6">
          <div className="bg-gradient-to-r from-purple-500/20 to-indigo-500/20 border-b border-white/10 px-6 py-4 -mx-6 -mt-6 mb-6 rounded-t-xl">
            <h2 className="text-xl font-semibold text-white">Create New Work Report</h2>
          </div>
          
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Task Selection */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Task ID <span className="text-red-400">*</span>
                </label>
                <select
                  name="taskId"
                  value={formData.taskId}
                  onChange={handleInputChange}
                  required
                  className="w-full px-4 py-2 bg-white/5 border border-white/10 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none text-white"
                >
                  <option value="" className="bg-gray-800">Select a task</option>
                  <option value="TASK-001" className="bg-gray-800">TASK-001 - Electrical Panel Inspection</option>
                  <option value="TASK-002" className="bg-gray-800">TASK-002 - HVAC System Maintenance</option>
                  <option value="TASK-004" className="bg-gray-800">TASK-004 - Safety Equipment Check</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Date Completed <span className="text-red-400">*</span>
                </label>
                <div className="relative">
                  <CalendarIcon className="h-5 w-5 absolute left-3 top-3 text-gray-400" />
                  <input
                    type="date"
                    name="dateCompleted"
                    value={formData.dateCompleted}
                    onChange={handleInputChange}
                    required
                    className="w-full pl-10 pr-4 py-2 bg-white/5 border border-white/10 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none text-white"
                  />
                </div>
              </div>
            </div>

            {/* Time Spent */}
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Time Spent (Hours) <span className="text-red-400">*</span>
              </label>
              <div className="relative">
                <ClockIcon className="h-5 w-5 absolute left-3 top-3 text-gray-400" />
                <input
                  type="number"
                  name="timeSpent"
                  value={formData.timeSpent}
                  onChange={handleInputChange}
                  step="0.5"
                  min="0"
                  required
                  placeholder="Enter hours"
                  className="w-full pl-10 pr-4 py-2 bg-white/5 border border-white/10 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none text-white placeholder-gray-500"
                />
              </div>
            </div>

            {/* Work Summary */}
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Work Summary <span className="text-red-400">*</span>
              </label>
              <textarea
                name="summary"
                value={formData.summary}
                onChange={handleInputChange}
                required
                rows="4"
                placeholder="Describe the work completed, actions taken, and results achieved..."
                className="w-full px-4 py-2 bg-white/5 border border-white/10 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none text-white placeholder-gray-500 resize-none"
              />
              <p className="text-xs text-gray-500 mt-1">{formData.summary.length}/500 characters</p>
            </div>

            {/* Issues Encountered */}
            <div>
              <label className="flex items-center gap-3">
                <input
                  type="checkbox"
                  name="issuesEncountered"
                  checked={formData.issuesEncountered}
                  onChange={handleInputChange}
                  className="w-5 h-5 rounded border-white/20 bg-white/5 text-purple-500 focus:ring-purple-500 focus:ring-offset-0 cursor-pointer"
                />
                <span className="text-sm font-medium text-gray-300">Issues Encountered During Work</span>
              </label>
            </div>

            {/* Issues Description */}
            {formData.issuesEncountered && (
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Describe Issues <span className="text-red-400">*</span>
                </label>
                <textarea
                  name="issuesDescription"
                  value={formData.issuesDescription}
                  onChange={handleInputChange}
                  required={formData.issuesEncountered}
                  rows="3"
                  placeholder="Describe any issues, challenges, or unexpected problems encountered..."
                  className="w-full px-4 py-2 bg-white/5 border border-white/10 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none text-white placeholder-gray-500 resize-none"
                />
              </div>
            )}

            {/* Additional Notes */}
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Additional Notes
              </label>
              <textarea
                name="notes"
                value={formData.notes}
                onChange={handleInputChange}
                rows="2"
                placeholder="Any additional information or recommendations (optional)"
                className="w-full px-4 py-2 bg-white/5 border border-white/10 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none text-white placeholder-gray-500 resize-none"
              />
            </div>

            {/* File Attachments */}
            <div className="border-2 border-dashed border-white/20 rounded-lg p-6 bg-white/5">
              <div className="text-center">
                <PhotoIcon className="h-12 w-12 text-gray-400 mx-auto mb-2" />
                <p className="text-sm font-medium text-gray-300 mb-1">Upload Attachments</p>
                <p className="text-xs text-gray-500 mb-4">
                  Add photos, documents, or other evidence (PDF, JPG, PNG)
                </p>
                <input
                  type="file"
                  multiple
                  onChange={handleFileChange}
                  className="hidden"
                  id="file-input"
                  accept=".pdf,.jpg,.jpeg,.png,.doc,.docx"
                />
                <label
                  htmlFor="file-input"
                  className="px-4 py-2 bg-gradient-to-r from-purple-500 to-indigo-500 text-white rounded-lg font-medium hover:shadow-lg hover:shadow-purple-500/30 transition-all duration-300 cursor-pointer inline-block"
                >
                  Choose Files
                </label>
              </div>

              {/* File List */}
              {formData.files.length > 0 && (
                <div className="mt-4 space-y-2">
                  {formData.files.map((file, index) => (
                    <div key={index} className="flex items-center justify-between bg-white/5 p-3 rounded-lg border border-white/10">
                      <div className="flex items-center gap-2">
                        <PaperClipIcon className="h-5 w-5 text-gray-400" />
                        <div>
                          <p className="text-sm font-medium text-gray-200">{file.name}</p>
                          <p className="text-xs text-gray-500">
                            {(file.size / 1024 / 1024).toFixed(2)} MB
                          </p>
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => removeFile(index)}
                        className="text-red-400 hover:text-red-300 text-sm font-medium"
                      >
                        Remove
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Submit Button */}
            <div className="flex gap-3 pt-4">
              <button
                type="submit"
                className="flex-1 py-3 px-4 rounded-lg bg-gradient-to-r from-purple-500 to-indigo-500 text-white font-bold hover:shadow-lg hover:shadow-purple-500/30 transition-all duration-300"
              >
                Submit Work Report
              </button>
              <button
                type="button"
                onClick={() => setFormData({
                  taskId: '', dateCompleted: '', timeSpent: '', summary: '',
                  issuesEncountered: false, issuesDescription: '', notes: '', files: [],
                })}
                className="py-3 px-4 rounded-lg border border-white/20 text-gray-300 font-medium hover:bg-white/10 transition-colors"
              >
                Clear Form
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Report History */}
      {activeTab === 'history' && (
        <div className="relative z-10 space-y-4 mt-6">
          {reports.map((report) => (
            <div key={report.id} className="bg-white/5 backdrop-blur-md border border-white/10 rounded-xl p-6 hover:bg-white/10 transition-all duration-300">
              <div className="space-y-4">
                {/* Header */}
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      {getStatusIcon(report.status)}
                      <h3 className="text-lg font-semibold text-white">{report.taskName}</h3>
                    </div>
                    <p className="text-gray-400 text-sm">{report.taskId} · Report #{report.id}</p>
                  </div>
                  <span className={`px-3 py-1 rounded-full text-xs font-medium border ${getStatusColor(report.status)}`}>
                    {report.status.split('-').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ')}
                  </span>
                </div>

                {/* Details Grid */}
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                  <div className="bg-white/5 rounded-lg p-3 border border-white/10">
                    <p className="text-xs text-gray-500">Submitted</p>
                    <p className="text-sm font-medium text-gray-200">{report.dateSubmitted}</p>
                  </div>
                  <div className="bg-white/5 rounded-lg p-3 border border-white/10">
                    <p className="text-xs text-gray-500">Time Spent</p>
                    <p className="text-sm font-medium text-gray-200">{report.timeSpent} hours</p>
                  </div>
                  <div className="bg-white/5 rounded-lg p-3 border border-white/10">
                    <p className="text-xs text-gray-500">Attachments</p>
                    <p className="text-sm font-medium text-gray-200">{report.attachments} files</p>
                  </div>
                  {report.approvedBy && (
                    <div className="bg-green-500/10 rounded-lg p-3 border border-green-500/20">
                      <p className="text-xs text-green-400">Approved By</p>
                      <p className="text-sm font-medium text-green-300">{report.approvedBy}</p>
                    </div>
                  )}
                </div>

                {/* Summary */}
                <div className="bg-white/5 rounded-lg p-4 border border-white/10">
                  <p className="text-sm text-gray-300">{report.summary}</p>
                </div>

                {/* Issues Alert */}
                {report.issues && (
                  <div className="bg-yellow-500/10 border border-yellow-500/30 rounded-lg p-4">
                    <p className="text-sm font-semibold text-yellow-300 mb-1">Issues Encountered</p>
                    <p className="text-sm text-yellow-200">{report.issuesDescription}</p>
                  </div>
                )}

                {/* Revision Notes */}
                {report.revisionNotes && (
                  <div className="bg-orange-500/10 border border-orange-500/30 rounded-lg p-4">
                    <p className="text-sm font-semibold text-orange-300 mb-1">Revision Required</p>
                    <p className="text-sm text-orange-200">{report.revisionNotes}</p>
                  </div>
                )}

                {/* Action Buttons */}
                <div className="flex gap-3 pt-2">
                  <button className="flex-1 py-2 px-4 rounded-lg border border-white/20 text-white font-medium hover:bg-white/10 transition-all duration-300">
                    View Details
                  </button>
                  {report.status === 'revision-needed' && (
                    <button className="flex-1 py-2 px-4 rounded-lg bg-gradient-to-r from-purple-500 to-indigo-500 text-white font-medium hover:shadow-lg hover:shadow-purple-500/30 transition-all duration-300">
                      Revise Report
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default UploadWorkReport;
