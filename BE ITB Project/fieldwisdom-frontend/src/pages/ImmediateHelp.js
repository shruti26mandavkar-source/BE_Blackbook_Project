import React, { useState } from 'react';
import { useSimpleApp } from '../context/SimpleAppContext';
import {
  ExclamationTriangleIcon,
  WrenchScrewdriverIcon,
  ShieldCheckIcon,
  ComputerDesktopIcon,
  BoltIcon,
  CheckCircleIcon,
  PhoneIcon,
} from '@heroicons/react/24/outline';


const ImmediateHelp = () => {
  const { user } = useSimpleApp();
  const isExperiencedTechnician = user?.role === 'technician_expert';
  const [helpRequest, setHelpRequest] = useState({
    issue: '',
    location: '',
    urgency: 'medium',
    description: '',
    contactMethod: 'chat',
  });
  const [loading, setLoading] = useState(false);
  const [requestSubmitted, setRequestSubmitted] = useState(false);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setHelpRequest((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      console.log('Immediate help request:', helpRequest);
      await new Promise((resolve) => setTimeout(resolve, 2000));
      setRequestSubmitted(true);
      alert('Help request submitted! A technician will contact you shortly.');
    } catch (error) {
      console.error('Help request failed:', error);
      alert('Failed to submit help request. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const quickHelpOptions = [
    {
      title: 'Equipment Failure',
      description: 'Machine breakdown or malfunction',
      icon: '🔧',
    },
    {
      title: 'Safety Concern',
      description: 'Immediate safety issue or hazard',
      icon: '⚠️',
    },
    {
      title: 'System Error',
      description: 'Software or system malfunction',
      icon: '💻',
    },
    {
      title: 'Power Issue',
      description: 'Electrical or power-related problem',
      icon: '⚡',
    },
  ];

  if (requestSubmitted) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-black p-8">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-green-500/10 rounded-full blur-3xl"></div>
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl"></div>
        </div>
        <div className="relative z-10 max-w-2xl mx-auto">
          <div className="bg-white/5 backdrop-blur-md border border-green-500/30 rounded-xl p-8 text-center">
            <div className="text-6xl mb-4">✅</div>
            <h2 className="text-2xl font-bold bg-gradient-to-r from-green-400 to-emerald-400 bg-clip-text text-transparent mb-2">
              Help Request Submitted!
            </h2>
            <p className="text-gray-400 mb-6">
              Your request has been received. A qualified technician will contact you within 5-10 minutes.
            </p>
            <div className="bg-green-500/10 p-4 rounded-lg mb-6 border border-green-500/20">
              <h3 className="font-medium text-green-400 mb-2">What happens next?</h3>
              <ul className="text-sm text-gray-400 text-left space-y-2">
                <li>• Our system will match your request with the nearest available expert</li>
                <li>• You'll receive a notification when help is on the way</li>
                <li>• Real-time tracking of technician arrival</li>
                <li>• Post-service feedback and knowledge update</li>
              </ul>
            </div>
            <button
              onClick={() => {
                setRequestSubmitted(false);
                setHelpRequest({
                  issue: '',
                  location: '',
                  urgency: 'medium',
                  description: '',
                  contactMethod: 'chat',
                });
              }}
              className="py-3 px-6 bg-gradient-to-r from-green-500 to-emerald-500 text-white font-medium rounded-lg hover:from-green-600 hover:to-emerald-600 transition-all shadow-lg shadow-green-500/30"
            >
              Submit Another Request
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-black p-8">
      {/* Background Effects */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-red-500/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-orange-500/10 rounded-full blur-3xl"></div>
      </div>

      {/* Header */}
      <div className="relative z-10">
        <div className="flex items-center gap-3 mb-2">
  <div className={`w-10 h-10 rounded-lg flex items-center justify-center shadow-lg ${isExperiencedTechnician ? 'bg-gradient-to-r from-emerald-500 to-green-500 shadow-emerald-500/30' : 'bg-gradient-to-r from-red-500 to-orange-500 shadow-red-500/30'}`}>
             {isExperiencedTechnician ? <CheckCircleIcon className="h-6 w-6 text-white" /> : <ExclamationTriangleIcon className="h-6 w-6 text-white" />}
           </div>
        <h1 className="text-3xl font-bold bg-gradient-to-r from-emerald-400 to-green-400 bg-clip-text text-transparent">
          {isExperiencedTechnician ? 'Expert Emergency Dispatch' : 'Immediate Help'}
        </h1>
        </div>
        <p className="text-gray-400">🚨 Emergency response available 24/7</p>
      </div>

      {/* Quick Help Options */}
      <div className="relative z-10 mt-8 bg-white/5 backdrop-blur-md border border-white/10 rounded-xl overflow-hidden">
        <div className="bg-gradient-to-r from-red-500/20 to-orange-500/20 border-b border-white/10 px-6 py-4">
          <h2 className="text-lg font-semibold text-white">Quick Help Options</h2>
        </div>
        <div className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {quickHelpOptions.map((option, index) => (
              <div
                key={index}
                className="p-4 border border-white/10 rounded-lg hover:border-red-500/50 hover:bg-red-500/10 cursor-pointer transition-all"
                onClick={() => setHelpRequest((prev) => ({ ...prev, issue: option.title }))}
              >
                <div className="text-2xl mb-2">{option.icon}</div>
                <h3 className="font-medium text-white mb-1">{option.title}</h3>
                <p className="text-sm text-gray-400">{option.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Help Request Form */}
      <div className="relative z-10 mt-6 bg-white/5 backdrop-blur-md border border-white/10 rounded-xl overflow-hidden">
        <div className="bg-gradient-to-r from-orange-500/20 to-red-500/20 border-b border-white/10 px-6 py-4">
          <h2 className="text-lg font-semibold text-white">Request Immediate Assistance</h2>
        </div>
        <div className="p-6">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Issue Type *</label>
                <select
                  name="issue"
                  value={helpRequest.issue}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent outline-none text-white"
                  required
                >
                  <option value="" className="bg-gray-800">Select issue type</option>
                  <option value="Equipment Failure" className="bg-gray-800">Equipment Failure</option>
                  <option value="Safety Concern" className="bg-gray-800">Safety Concern</option>
                  <option value="System Error" className="bg-gray-800">System Error</option>
                  <option value="Power Issue" className="bg-gray-800">Power Issue</option>
                  <option value="Other" className="bg-gray-800">Other</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Location *</label>
                <input
                  type="text"
                  name="location"
                  value={helpRequest.location}
                  onChange={handleInputChange}
                  placeholder="e.g., Factory Floor A, Machine #5"
                  className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent outline-none text-white placeholder-gray-500"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Urgency Level</label>
              <div className="flex flex-wrap gap-4">
                <label className="flex items-center cursor-pointer">
                  <input
                    type="radio"
                    name="urgency"
                    value="low"
                    checked={helpRequest.urgency === 'low'}
                    onChange={handleInputChange}
                    className="mr-2 accent-green-500"
                  />
                  <span className="text-green-400">🟢 Low</span>
                </label>
                <label className="flex items-center cursor-pointer">
                  <input
                    type="radio"
                    name="urgency"
                    value="medium"
                    checked={helpRequest.urgency === 'medium'}
                    onChange={handleInputChange}
                    className="mr-2 accent-yellow-500"
                  />
                  <span className="text-yellow-400">🟡 Medium</span>
                </label>
                <label className="flex items-center cursor-pointer">
                  <input
                    type="radio"
                    name="urgency"
                    value="high"
                    checked={helpRequest.urgency === 'high'}
                    onChange={handleInputChange}
                    className="mr-2 accent-red-500"
                  />
                  <span className="text-red-400">🔴 High</span>
                </label>
                <label className="flex items-center cursor-pointer">
                  <input
                    type="radio"
                    name="urgency"
                    value="critical"
                    checked={helpRequest.urgency === 'critical'}
                    onChange={handleInputChange}
                    className="mr-2 accent-red-700"
                  />
                  <span className="text-red-500 font-bold">🚨 Critical</span>
                </label>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Detailed Description *</label>
              <textarea
                name="description"
                value={helpRequest.description}
                onChange={handleInputChange}
                rows={4}
                className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent outline-none text-white placeholder-gray-500"
                placeholder="Describe the issue in detail, including what you observed, when it started, and any error messages..."
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Preferred Contact Method</label>
              <div className="flex flex-wrap gap-4">
                <label className="flex items-center cursor-pointer">
                  <input
                    type="radio"
                    name="contactMethod"
                    value="chat"
                    checked={helpRequest.contactMethod === 'chat'}
                    onChange={handleInputChange}
                    className="mr-2 accent-blue-500"
                  />
                  <span className="text-gray-300">💬 Chat</span>
                </label>
                <label className="flex items-center cursor-pointer">
                  <input
                    type="radio"
                    name="contactMethod"
                    value="call"
                    checked={helpRequest.contactMethod === 'call'}
                    onChange={handleInputChange}
                    className="mr-2 accent-blue-500"
                  />
                  <span className="text-gray-300">📞 Phone Call</span>
                </label>
                <label className="flex items-center cursor-pointer">
                  <input
                    type="radio"
                    name="contactMethod"
                    value="video"
                    checked={helpRequest.contactMethod === 'video'}
                    onChange={handleInputChange}
                    className="mr-2 accent-blue-500"
                  />
                  <span className="text-gray-300">📹 Video Call</span>
                </label>
              </div>
            </div>

            <div className="bg-red-500/10 p-4 rounded-lg border border-red-500/20">
              <h4 className="font-medium text-red-400 mb-2 flex items-center gap-2">
                <PhoneIcon className="h-5 w-5" />
                Emergency Contact
              </h4>
              <p className="text-sm text-gray-400">
                For critical safety issues, call emergency hotline: <strong className="text-red-400">+1-800-HELP-NOW</strong>
              </p>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-4 px-6 bg-gradient-to-r from-red-600 to-orange-600 text-white font-medium rounded-lg hover:from-red-700 hover:to-orange-700 transition-all shadow-lg shadow-red-500/30 disabled:opacity-50 disabled:cursor-not-allowed text-lg"
            >
              {loading ? '🚀 Submitting Request...' : '🚨 Request Immediate Help'}
            </button>
          </form>
        </div>
      </div>

      {/* Response Time Information */}
      <div className="relative z-10 mt-6 bg-white/5 backdrop-blur-md border border-white/10 rounded-xl overflow-hidden">
        <div className="bg-gradient-to-r from-yellow-500/20 to-red-500/20 border-b border-white/10 px-6 py-4">
          <h2 className="text-lg font-semibold text-white">Expected Response Times</h2>
        </div>
        <div className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 text-center">
            <div className="bg-green-500/10 p-4 rounded-lg border border-green-500/20">
            <div className="text-2xl mb-2">{isExperiencedTechnician ? '🏆' : '🟢'}</div>
              <div className="font-medium {isExperiencedTechnician ? 'text-emerald-400' : 'text-green-400'}">Priority Dispatch</div>
              <div className="text-sm text-gray-400">{isExperiencedTechnician ? 'VIP Queue' : '30-60 minutes'}</div>
            </div>
            <div className="bg-yellow-500/10 p-4 rounded-lg border border-yellow-500/20">
              <div className="text-2xl mb-2">🟡</div>
              <div className="font-medium text-yellow-400">Medium Priority</div>
              <div className="text-sm text-gray-400">15-30 minutes</div>
            </div>
            <div className="bg-orange-500/10 p-4 rounded-lg border border-orange-500/20">
              <div className="text-2xl mb-2">🔴</div>
              <div className="font-medium text-orange-400">High Priority</div>
              <div className="text-sm text-gray-400">5-15 minutes</div>
            </div>
            <div className="bg-red-500/10 p-4 rounded-lg border border-red-500/20">
              <div className="text-2xl mb-2">🚨</div>
              <div className="font-medium text-red-400">Critical</div>
              <div className="text-sm text-gray-400">Immediate (2-5 min)</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ImmediateHelp;
