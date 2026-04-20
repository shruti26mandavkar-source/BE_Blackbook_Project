import React, { useState } from 'react';
import {
  ExclamationTriangleIcon,
  CheckCircleIcon,
  XMarkIcon,
  PaperClipIcon,
  ArrowPathIcon,
  ClockIcon,
  MapPinIcon,
} from '@heroicons/react/24/outline';
import { Card, CardHeader, CardTitle, CardContent } from '../components/ui/Card';
import Button from '../components/ui/Button';
import Input from '../components/ui/Input';
import { useSimpleApp } from '../context/SimpleAppContext';

const RaiseIssue = () => {
  const { addNotification } = useSimpleApp();
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    severity: 'medium',
    category: 'equipment',
    location: '',
    attachments: [],
  });
  const [submitting, setSubmitting] = useState(false);
  const [issues, setIssues] = useState([
    {
      id: 'ISSUE-001',
      title: 'Pump Motor Not Starting',
      description: 'The main pump motor fails to start on cold mornings',
      severity: 'high',
      category: 'equipment',
      status: 'open',
      location: 'Field Station A',
      createdAt: '2025-02-14',
    },
    {
      id: 'ISSUE-002',
      title: 'Pressure Gauge Calibration Needed',
      description: 'Pressure readings seem inaccurate compared to manual measurements',
      severity: 'medium',
      category: 'maintenance',
      status: 'in-progress',
      location: 'Field Station B',
      createdAt: '2025-02-13',
    },
    {
      id: 'ISSUE-003',
      title: 'Safety Valve Leakage',
      description: 'Minor leakage detected in the main safety valve assembly',
      severity: 'critical',
      category: 'safety',
      status: 'open',
      location: 'Field Station C',
      createdAt: '2025-02-15',
    },
  ]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleFileChange = (e) => {
    const files = Array.from(e.target.files || []);
    setFormData((prev) => ({
      ...prev,
      attachments: [...prev.attachments, ...files],
    }));
  };

  const removeAttachment = (index) => {
    setFormData((prev) => ({
      ...prev,
      attachments: prev.attachments.filter((_, i) => i !== index),
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!formData.title.trim() || !formData.description.trim()) {
      addNotification({
        type: 'error',
        title: 'Validation Error',
        message: 'Please fill in all required fields',
      });
      return;
    }

    setSubmitting(true);
    try {
      const newIssue = {
        id: `ISSUE-${String(issues.length + 1).padStart(3, '0')}`,
        ...formData,
        status: 'open',
        createdAt: new Date().toISOString().split('T')[0],
      };

      setIssues((prev) => [newIssue, ...prev]);
      setFormData({
        title: '',
        description: '',
        severity: 'medium',
        category: 'equipment',
        location: '',
        attachments: [],
      });

      addNotification({
        type: 'success',
        title: 'Issue Raised Successfully',
        message: `Issue ${newIssue.id} has been created and assigned to technicians.`,
      });
    } catch (error) {
      addNotification({
        type: 'error',
        title: 'Error',
        message: 'Failed to raise issue. Please try again.',
      });
    } finally {
      setSubmitting(false);
    }
  };

  const getSeverityColor = (severity) => {
    switch (severity) {
      case 'critical':
        return 'text-red-400 bg-red-500/20 border-red-500/30';
      case 'high':
        return 'text-orange-400 bg-orange-500/20 border-orange-500/30';
      case 'medium':
        return 'text-yellow-400 bg-yellow-500/20 border-yellow-500/30';
      case 'low':
        return 'text-green-400 bg-green-500/20 border-green-500/30';
      default:
        return 'text-gray-400 bg-gray-500/20 border-gray-500/30';
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'open':
        return 'text-blue-400 bg-blue-500/20';
      case 'in-progress':
        return 'text-purple-400 bg-purple-500/20';
      case 'resolved':
        return 'text-green-400 bg-green-500/20';
      case 'closed':
        return 'text-gray-400 bg-gray-500/20';
      default:
        return 'text-gray-400 bg-gray-500/20';
    }
  };

  const getStatusDotColor = (status) => {
    switch (status) {
      case 'open':
        return 'bg-blue-500';
      case 'in-progress':
        return 'bg-purple-500';
      case 'resolved':
        return 'bg-green-500';
      case 'closed':
        return 'bg-gray-500';
      default:
        return 'bg-gray-500';
    }
  };

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Enhanced Header with Animated Elements */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-slate-900 via-gray-900 to-slate-900 border border-white/10 p-8">
        {/* Animated floating orbs */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-br from-orange-500/30 to-red-500/30 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-gradient-to-tr from-red-500/20 to-orange-500/20 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
        <div className="absolute top-1/2 left-1/2 w-48 h-48 bg-yellow-500/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '2s' }}></div>
        
        {/* Grid pattern overlay */}
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iMC4wMyI+PHBhdGggZD0iTTM2IDM0djItSDI0di0yaDEyek0zNiA2NHYySDI0di0yaDEyeiIvPjwvZz48L2c+PC9zdmc+')] opacity-30"></div>
        
        <div className="relative flex items-center gap-6">
          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-br from-orange-500 to-red-500 rounded-2xl blur-lg opacity-75 animate-pulse"></div>
            <div className="relative p-4 bg-gradient-to-br from-orange-500 to-red-500 rounded-2xl shadow-xl">
              <ExclamationTriangleIcon className="h-10 w-10 text-white" />
            </div>
          </div>
          <div>
            <h1 className="text-4xl font-bold text-white mb-2 tracking-tight">
              Raise an <span className="bg-gradient-to-r from-orange-400 to-red-400 bg-clip-text text-transparent">Issue</span>
            </h1>
            <p className="text-gray-400 text-lg">Report technical issues, equipment failures, or service requests</p>
            <div className="flex items-center gap-4 mt-3">
              <span className="flex items-center gap-1.5 text-sm text-gray-500">
                <ClockIcon className="h-4 w-4" />
                Real-time tracking
              </span>
              <span className="flex items-center gap-1.5 text-sm text-gray-500">
                <MapPinIcon className="h-4 w-4" />
                Location-based
              </span>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Enhanced Issue Form with Glassmorphism */}
        <div className="lg:col-span-1">
          <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-gray-900/80 to-gray-800/80 backdrop-blur-xl border border-white/10">
            {/* Decorative elements */}
            <div className="absolute top-0 right-0 w-40 h-40 bg-gradient-to-br from-orange-500/20 to-red-500/20 rounded-full blur-3xl"></div>
            <div className="absolute bottom-0 left-0 w-32 h-32 bg-gradient-to-tr from-yellow-500/10 to-orange-500/10 rounded-full blur-3xl"></div>
            
            <div className="relative z-10 p-6">
              <div className="flex items-center gap-3 mb-6">
                <div className="p-2.5 bg-gradient-to-br from-orange-500 to-red-500 rounded-xl shadow-lg shadow-orange-500/20">
                  <ExclamationTriangleIcon className="h-5 w-5 text-white" />
                </div>
                <h2 className="text-xl font-semibold text-white">New Issue</h2>
              </div>
              
              <form onSubmit={handleSubmit} className="space-y-5">
                {/* Floating Label Input */}
                <div className="relative">
                  <input
                    type="text"
                    name="title"
                    value={formData.title}
                    onChange={handleInputChange}
                    placeholder=" "
                    required
                    className="peer w-full px-4 pt-6 pb-2 bg-white/5 border border-white/10 rounded-xl text-white placeholder-transparent focus:ring-2 focus:ring-orange-500 focus:border-transparent focus:bg-white/10 transition-all duration-300"
                  />
                  <label className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 text-sm transition-all duration-300 pointer-events-none peer-placeholder-shown:top-1/2 peer-placeholder-shown:text-base peer-placeholder-shown:text-gray-400 peer-focus:top-3 peer-focus:text-xs peer-focus:text-orange-400">
                    Issue Title <span className="text-orange-400">*</span>
                  </label>
                </div>

                {/* Floating Label Textarea */}
                <div className="relative">
                  <textarea
                    name="description"
                    value={formData.description}
                    onChange={handleInputChange}
                    placeholder=" "
                    rows="3"
                    className="peer w-full px-4 pt-6 pb-2 bg-white/5 border border-white/10 rounded-xl text-white placeholder-transparent focus:ring-2 focus:ring-orange-500 focus:border-transparent focus:bg-white/10 transition-all duration-300 resize-none"
                    required
                  />
                  <label className="absolute left-4 top-3 text-gray-400 text-sm transition-all duration-300 pointer-events-none peer-placeholder-shown:top-3 peer-placeholder-shown:text-base peer-placeholder-shown:text-gray-400 peer-focus:top-1 peer-focus:text-xs peer-focus:text-orange-400">
                    Description <span className="text-orange-400">*</span>
                  </label>
                </div>

                {/* Enhanced Select */}
                <div className="relative">
                  <label className="block text-xs font-medium text-gray-400 mb-2 ml-1">Severity Level</label>
                  <select
                    name="severity"
                    value={formData.severity}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white focus:ring-2 focus:ring-orange-500 focus:border-transparent focus:bg-white/10 transition-all duration-300 [&>option]:bg-gray-800 appearance-none cursor-pointer"
                  >
                    <option value="low">🟢 Low - Can wait</option>
                    <option value="medium">🟡 Medium - Important</option>
                    <option value="high">🟠 High - Urgent</option>
                    <option value="critical">🔴 Critical - Emergency</option>
                  </select>
                  <div className="absolute right-3 top-9 pointer-events-none">
                    <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                    </svg>
                  </div>
                </div>

                <div className="relative">
                  <label className="block text-xs font-medium text-gray-400 mb-2 ml-1">Category</label>
                  <select
                    name="category"
                    value={formData.category}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white focus:ring-2 focus:ring-orange-500 focus:border-transparent focus:bg-white/10 transition-all duration-300 [&>option]:bg-gray-800 appearance-none cursor-pointer"
                  >
                    <option value="equipment">🔧 Equipment Failure</option>
                    <option value="maintenance">🛠️ Maintenance</option>
                    <option value="service">📋 Service Request</option>
                    <option value="safety">⚠️ Safety Concern</option>
                    <option value="other">📌 Other</option>
                  </select>
                  <div className="absolute right-3 top-9 pointer-events-none">
                    <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                    </svg>
                  </div>
                </div>

                <div className="relative">
                  <input
                    type="text"
                    name="location"
                    value={formData.location}
                    onChange={handleInputChange}
                    placeholder=" "
                    className="peer w-full px-4 pt-6 pb-2 bg-white/5 border border-white/10 rounded-xl text-white placeholder-transparent focus:ring-2 focus:ring-orange-500 focus:border-transparent focus:bg-white/10 transition-all duration-300"
                  />
                  <label className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 text-sm transition-all duration-300 pointer-events-none peer-placeholder-shown:top-1/2 peer-placeholder-shown:text-base peer-placeholder-shown:text-gray-400 peer-focus:top-3 peer-focus:text-xs peer-focus:text-orange-400">
                    Location
                  </label>
                </div>

                {/* Enhanced File Upload */}
                <div className="relative">
                  <label className="block text-sm font-medium text-gray-300 mb-2 ml-1">
                    <PaperClipIcon className="h-4 w-4 inline mr-1" />
                    Attachments
                  </label>
                  <div className="relative group">
                    <input
                      type="file"
                      multiple
                      onChange={handleFileChange}
                      className="block w-full text-sm text-gray-400 file:mr-4 file:py-3 file:px-4 file:rounded-xl file:border-0 file:text-sm file:font-semibold file:bg-gradient-to-r file:from-orange-500/20 file:to-red-500/20 file:text-orange-400 hover:file:from-orange-500/30 file:to-red-500/30 file:transition-all file:duration-300 cursor-pointer file:cursor-pointer bg-white/5 rounded-xl border border-white/10 p-2"
                    />
                  </div>
                  {formData.attachments.length > 0 && (
                    <div className="mt-3 space-y-2">
                      {formData.attachments.map((file, idx) => (
                        <div key={idx} className="flex items-center justify-between p-3 bg-white/5 rounded-xl border border-white/10 animate-fade-in">
                          <div className="flex items-center gap-2">
                            <PaperClipIcon className="h-4 w-4 text-gray-400" />
                            <span className="text-gray-300 text-sm truncate max-w-[150px]">{file.name}</span>
                          </div>
                          <button
                            type="button"
                            onClick={() => removeAttachment(idx)}
                            className="text-red-400 hover:text-red-300 transition-colors p-1 hover:bg-red-500/20 rounded-lg"
                          >
                            <XMarkIcon className="h-4 w-4" />
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 text-white font-semibold py-3.5 px-6 rounded-xl shadow-lg shadow-orange-500/25 hover:shadow-orange-500/40 transition-all duration-300 transform hover:scale-[1.02] hover:-translate-y-0.5 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 group"
                >
                  {submitting ? (
                    <>
                      <ArrowPathIcon className="h-5 w-5 animate-spin group-hover:rotate-180 transition-transform duration-500" />
                      Submitting...
                    </>
                  ) : (
                    <>
                      <ExclamationTriangleIcon className="h-5 w-5 group-hover:animate-bounce" />
                      Raise Issue
                    </>
                  )}
                </button>
              </form>
            </div>
          </div>
        </div>

        {/* Enhanced Issues List */}
        <div className="lg:col-span-2">
          <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-gray-900/80 to-gray-800/80 backdrop-blur-xl border border-white/10">
            <div className="absolute top-0 right-0 w-40 h-40 bg-gradient-to-br from-blue-500/20 to-indigo-500/20 rounded-full blur-3xl"></div>
            <div className="absolute bottom-0 left-0 w-32 h-32 bg-gradient-to-tr from-cyan-500/10 to-blue-500/10 rounded-full blur-3xl"></div>
            
            <div className="relative z-10 p-6">
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-3">
                  <div className="p-2.5 bg-gradient-to-br from-blue-500 to-indigo-500 rounded-xl shadow-lg shadow-blue-500/20">
                    <ExclamationTriangleIcon className="h-5 w-5 text-white" />
                  </div>
                  <h2 className="text-xl font-semibold text-white">Recent Issues</h2>
                  <span className="px-2.5 py-1 bg-white/10 rounded-full text-xs text-gray-300 border border-white/10">
                    {issues.length} total
                  </span>
                </div>
              </div>
              
              {issues.length === 0 ? (
                <div className="text-center py-12">
                  <div className="relative inline-block">
                    <div className="absolute inset-0 bg-green-500/20 rounded-full blur-2xl"></div>
                    <div className="relative p-4 bg-green-500/20 rounded-full">
                      <CheckCircleIcon className="h-12 w-12 text-green-400" />
                    </div>
                  </div>
                  <p className="text-gray-400 text-lg mt-4">No issues reported. Great work!</p>
                </div>
              ) : (
                <div className="space-y-4">
                  {issues.map((issue, index) => (
                    <div
                      key={issue.id}
                      className="group p-5 rounded-2xl bg-white/5 border border-white/10 hover:bg-white/10 hover:border-white/20 transition-all duration-300 transform hover:scale-[1.01] hover:shadow-xl hover:shadow-black/20 animate-fade-in"
                      style={{ animationDelay: `${index * 100}ms` }}
                    >
                      <div className="flex items-start justify-between mb-4">
                        <div className="flex-1">
                          <div className="flex items-center gap-3 mb-2">
                            {/* Status Timeline Dots */}
                            <div className="flex items-center gap-1">
                              <div className={`w-2.5 h-2.5 rounded-full ${getStatusDotColor(issue.status)} ring-2 ring-offset-2 ring-offset-gray-900 ring-transparent group-hover:ring-orange-500/50 transition-all`}></div>
                              <div className="w-6 h-0.5 bg-gradient-to-r from-white/20 to-white/5"></div>
                            </div>
                            <h3 className="font-semibold text-white group-hover:text-orange-400 transition-colors text-lg">{issue.title}</h3>
                          </div>
                          <p className="text-sm text-gray-400 mt-2 line-clamp-2 ml-11">{issue.description}</p>
                        </div>
                        <span className={`px-3 py-1.5 rounded-full text-xs font-medium ${getStatusColor(issue.status)} border border-current/20`}>
                          {issue.status.charAt(0).toUpperCase() + issue.status.slice(1)}
                        </span>
                      </div>

                      <div className="flex flex-wrap gap-2 ml-11">
                        <span className={`px-3 py-1.5 rounded-full text-xs font-medium border ${getSeverityColor(issue.severity)}`}>
                          {issue.severity === 'critical' && '🔴 '}
                          {issue.severity === 'high' && '🟠 '}
                          {issue.severity === 'medium' && '🟡 '}
                          {issue.severity === 'low' && '🟢 '}
                          {issue.severity.charAt(0).toUpperCase() + issue.severity.slice(1)}
                        </span>
                        <span className="px-3 py-1.5 rounded-full text-xs font-medium bg-white/10 text-gray-300 border border-white/10">
                          {issue.category === 'equipment' && '🔧 '}
                          {issue.category === 'maintenance' && '🛠️ '}
                          {issue.category === 'service' && '📋 '}
                          {issue.category === 'safety' && '⚠️ '}
                          {issue.category.charAt(0).toUpperCase() + issue.category.slice(1)}
                        </span>
                        <span className="px-3 py-1.5 rounded-full text-xs font-medium bg-blue-500/20 text-blue-400 border border-blue-500/30">
                          <MapPinIcon className="h-3 w-3 inline mr-1" />
                          {issue.location}
                        </span>
                      </div>

                      <div className="mt-4 pt-4 border-t border-white/5 flex items-center justify-between ml-11">
                        <div className="flex items-center gap-3">
                          <span className="bg-white/5 px-3 py-1.5 rounded-lg text-xs text-gray-400 font-mono border border-white/5">
                            ID: {issue.id}
                          </span>
                          <span className="text-xs text-gray-500">•</span>
                          <span className="text-xs text-gray-500 flex items-center gap-1">
                            <ClockIcon className="h-3 w-3" />
                            {issue.createdAt}
                          </span>
                        </div>
                        <button className="text-xs text-orange-400 hover:text-orange-300 transition-colors flex items-center gap-1 opacity-0 group-hover:opacity-100">
                          View Details
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
                          </svg>
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RaiseIssue;
