import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  AcademicCapIcon,
  CheckCircleIcon,
  PlayIcon,
  DocumentTextIcon,
  CheckIcon,
  LockClosedIcon,
  StarIcon,
} from '@heroicons/react/24/outline';

const TrainingSkillLearning = () => {
  const [activeTab, setActiveTab] = useState('all');
  const [modules] = useState([
    {
      id: 'MOD-001',
      title: 'Electrical Safety Fundamentals',
      category: 'Electrical',
      difficulty: 'beginner',
      progress: 100,
      status: 'completed',
      rating: 5,
      duration: '2 hours',
      description: 'Learn the basics of electrical safety and proper handling equipment',
      lessons: 8,
      completedLessons: 8,
      resources: [
        { type: 'video', title: 'Introduction to Electrical Safety', duration: '15 min' },
        { type: 'document', title: 'Safety Guidelines PDF', size: '2.4 MB' },
        { type: 'quiz', title: 'Safety Quiz', questions: 10 },
      ],
      certificate: true,
    },
    {
      id: 'MOD-002',
      title: 'HVAC System Maintenance',
      category: 'Mechanical',
      difficulty: 'intermediate',
      progress: 65,
      status: 'in-progress',
      rating: 4,
      duration: '3 hours',
      description: 'Master HVAC maintenance, repairs, and troubleshooting techniques',
      lessons: 12,
      completedLessons: 8,
      resources: [
        { type: 'video', title: 'HVAC Basics', duration: '20 min' },
        { type: 'video', title: 'Maintenance Procedures', duration: '18 min' },
        { type: 'document', title: 'Troubleshooting Guide', size: '3.1 MB' },
        { type: 'quiz', title: 'Maintenance Quiz', questions: 15 },
      ],
      certificate: false,
    },
    {
      id: 'MOD-003',
      title: 'Plumbing Systems & Repairs',
      category: 'Mechanical',
      difficulty: 'intermediate',
      progress: 30,
      status: 'in-progress',
      rating: 0,
      duration: '2.5 hours',
      description: 'Comprehensive guide to plumbing systems, repairs, and installation',
      lessons: 10,
      completedLessons: 3,
      resources: [
        { type: 'video', title: 'Pipe Systems Overview', duration: '22 min' },
        { type: 'document', title: 'Repair Procedures', size: '2.8 MB' },
        { type: 'quiz', title: 'Plumbing Quiz', questions: 12 },
      ],
      certificate: false,
    },
    {
      id: 'MOD-004',
      title: 'Fire Safety & Emergency Response',
      category: 'Safety',
      difficulty: 'advanced',
      progress: 0,
      status: 'locked',
      rating: 0,
      duration: '1.5 hours',
      description: 'Critical skills for emergency response and fire safety procedures',
      lessons: 6,
      completedLessons: 0,
      resources: [
        { type: 'video', title: 'Emergency Protocols', duration: '18 min' },
        { type: 'document', title: 'Safety Manual', size: '4.2 MB' },
        { type: 'quiz', title: 'Emergency Response Quiz', questions: 10 },
      ],
      certificate: true,
      prerequisite: 'Electrical Safety Fundamentals',
    },
    {
      id: 'MOD-005',
      title: 'Advanced Troubleshooting',
      category: 'Technical',
      difficulty: 'advanced',
      progress: 0,
      status: 'locked',
      rating: 0,
      duration: '4 hours',
      description: 'Advanced diagnostic techniques and problem-solving methodologies',
      lessons: 16,
      completedLessons: 0,
      resources: [
        { type: 'video', title: 'Diagnostic Tools', duration: '25 min' },
        { type: 'document', title: 'Troubleshooting Flowcharts', size: '3.5 MB' },
        { type: 'quiz', title: 'Advanced Quiz', questions: 20 },
      ],
      certificate: true,
      prerequisite: 'HVAC System Maintenance',
    },
  ]);

  const [selectedModule, setSelectedModule] = useState(null);

  const getCategoryColor = (category) => {
    switch (category) {
      case 'Electrical':
        return 'bg-yellow-500/20 text-yellow-300 border-yellow-500/30';
      case 'Mechanical':
        return 'bg-blue-500/20 text-blue-300 border-blue-500/30';
      case 'Safety':
        return 'bg-red-500/20 text-red-300 border-red-500/30';
      case 'Technical':
        return 'bg-purple-500/20 text-purple-300 border-purple-500/30';
      default:
        return 'bg-gray-500/20 text-gray-300 border-gray-500/30';
    }
  };

  const getDifficultyColor = (difficulty) => {
    switch (difficulty) {
      case 'beginner':
        return 'text-green-400 bg-green-500/20';
      case 'intermediate':
        return 'text-orange-400 bg-orange-500/20';
      case 'advanced':
        return 'text-red-400 bg-red-500/20';
      default:
        return 'text-gray-400 bg-gray-500/20';
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'completed':
        return <CheckCircleIcon className="h-5 w-5 text-green-400" />;
      case 'in-progress':
        return <PlayIcon className="h-5 w-5 text-blue-400" />;
      case 'locked':
        return <LockClosedIcon className="h-5 w-5 text-gray-500" />;
      default:
        return null;
    }
  };

  const completedModules = modules.filter((m) => m.status === 'completed').length;
  const inProgressModules = modules.filter((m) => m.status === 'in-progress').length;
  const overallProgress = Math.round(
    modules.reduce((sum, m) => sum + m.progress, 0) / modules.length
  );

  const filteredModules = activeTab === 'all' 
    ? modules 
    : modules.filter((m) => m.status === activeTab);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-black">
      {/* Background Effects */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-green-500/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl"></div>
      </div>

      {/* Navigation */}
      <nav className="fixed top-0 w-full z-40 bg-black/30 backdrop-blur-md border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex justify-between items-center">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-gradient-to-r from-green-500 to-emerald-500 flex items-center justify-center shadow-lg">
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
            <AcademicCapIcon className="h-8 w-8 text-green-400" />
            <h1 className="text-3xl font-bold text-white">Training & Skill Learning</h1>
          </div>
          <p className="text-gray-400">Enhance your skills with comprehensive training modules</p>
        </div>

        {/* Progress Overview */}
        <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-6 mb-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div>
              <p className="text-sm text-gray-400 mb-1">Overall Progress</p>
              <p className="text-3xl font-bold text-green-400">{overallProgress}%</p>
            </div>
            <div>
              <p className="text-sm text-gray-400 mb-1">Completed</p>
              <p className="text-3xl font-bold text-green-400">{completedModules}</p>
            </div>
            <div>
              <p className="text-sm text-gray-400 mb-1">In Progress</p>
              <p className="text-3xl font-bold text-blue-400">{inProgressModules}</p>
            </div>
            <div>
              <p className="text-sm text-gray-400 mb-1">Total Modules</p>
              <p className="text-3xl font-bold text-gray-300">{modules.length}</p>
            </div>
          </div>
          <div className="mt-4 w-full bg-white/10 rounded-full h-2">
            <div
              className="bg-gradient-to-r from-green-500 to-emerald-500 h-2 rounded-full transition-all"
              style={{ width: `${overallProgress}%` }}
            />
          </div>
        </div>

        {/* Filter Tabs */}
        <div className="flex flex-wrap gap-2 mb-8">
          {['all', 'completed', 'in-progress', 'locked'].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-4 py-2 rounded-lg font-medium transition-all duration-300 ${
                activeTab === tab
                  ? 'bg-gradient-to-r from-green-500 to-emerald-500 text-white shadow-lg shadow-green-500/30'
                  : 'bg-white/10 text-gray-300 hover:bg-white/20 border border-white/10'
              }`}
            >
              {tab.charAt(0).toUpperCase() + tab.slice(1)}
            </button>
          ))}
        </div>

        {/* Modules Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {filteredModules.map((module) => (
            <div 
              key={module.id} 
              className={`bg-white/5 backdrop-blur-md border border-white/10 rounded-xl p-6 hover:bg-white/10 transition-all duration-300 ${module.status === 'locked' ? 'opacity-60' : ''}`}
            >
              <div className="space-y-4">
                {/* Header */}
                <div>
                  <div className="flex items-start justify-between mb-2">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        {getStatusIcon(module.status)}
                        <h3 className="text-lg font-semibold text-white">{module.title}</h3>
                      </div>
                      <p className="text-gray-400 text-sm">{module.description}</p>
                    </div>
                  </div>
                  <div className="flex gap-2 flex-wrap">
                    <span className={`px-3 py-1 rounded-full text-xs font-medium border ${getCategoryColor(module.category)}`}>
                      {module.category}
                    </span>
                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${getDifficultyColor(module.difficulty)}`}>
                      {module.difficulty.charAt(0).toUpperCase() + module.difficulty.slice(1)}
                    </span>
                  </div>
                </div>

                {/* Lesson Progress */}
                <div>
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-sm font-medium text-gray-300">
                      Lessons: {module.completedLessons}/{module.lessons}
                    </span>
                    <span className="text-sm font-semibold text-white">{module.progress}%</span>
                  </div>
                  <div className="w-full bg-white/10 rounded-full h-2">
                    <div
                      className="bg-gradient-to-r from-green-500 to-emerald-500 h-2 rounded-full transition-all"
                      style={{ width: `${module.progress}%` }}
                    />
                  </div>
                </div>

                {/* Module Info */}
                <div className="grid grid-cols-2 gap-3 text-sm">
                  <div className="bg-white/5 rounded p-2">
                    <p className="text-gray-500 text-xs">Duration</p>
                    <p className="font-medium text-gray-200">{module.duration}</p>
                  </div>
                  <div className="bg-white/5 rounded p-2">
                    <p className="text-gray-500 text-xs">Rating</p>
                    <p className="font-medium text-gray-200">
                      {module.rating > 0 ? (
                        <span className="flex items-center gap-1">
                          {module.rating}
                          <StarIcon className="h-4 w-4 text-yellow-500 fill-yellow-500" />
                        </span>
                      ) : (
                        'Not rated'
                      )}
                    </p>
                  </div>
                </div>

                {/* Resources Preview */}
                {module.resources.length > 0 && (
                  <div className="bg-white/5 rounded-lg p-3 border border-white/10">
                    <p className="text-xs font-semibold text-gray-400 mb-2">Resources</p>
                    <div className="space-y-2">
                      {module.resources.slice(0, 3).map((resource, idx) => (
                        <div key={idx} className="flex items-center gap-2">
                          {resource.type === 'video' && <PlayIcon className="h-4 w-4 text-blue-400" />}
                          {resource.type === 'document' && <DocumentTextIcon className="h-4 w-4 text-orange-400" />}
                          {resource.type === 'quiz' && <CheckIcon className="h-4 w-4 text-green-400" />}
                          <span className="text-sm text-gray-300">{resource.title}</span>
                        </div>
                      ))}
                      {module.resources.length > 3 && (
                        <p className="text-xs text-gray-500">+{module.resources.length - 3} more resource(s)</p>
                      )}
                    </div>
                  </div>
                )}

                {/* Certificate */}
                {module.certificate && module.status === 'completed' && (
                  <div className="bg-amber-500/20 border border-amber-500/30 rounded-lg p-3">
                    <p className="text-sm font-semibold text-amber-300">✓ Certificate Earned</p>
                  </div>
                )}

                {/* Prerequisite Message */}
                {module.status === 'locked' && module.prerequisite && (
                  <div className="bg-white/5 rounded-lg p-3 text-center">
                    <p className="text-xs text-gray-400">
                      Complete "<strong className="text-gray-300">{module.prerequisite}</strong>" to unlock
                    </p>
                  </div>
                )}

                {/* Action Buttons */}
                <div className="flex gap-3 pt-2">
                  {module.status === 'locked' ? (
                    <button 
                      disabled
                      className="flex-1 py-2 px-4 rounded-lg bg-gray-500/20 text-gray-400 font-medium cursor-not-allowed border border-gray-500/20"
                    >
                      Locked
                    </button>
                  ) : (
                    <button 
                      onClick={() => setSelectedModule(module)}
                      className="flex-1 py-2 px-4 rounded-lg bg-gradient-to-r from-green-500 to-emerald-500 text-white font-medium hover:shadow-lg hover:shadow-green-500/30 transition-all duration-300"
                    >
                      {module.status === 'completed' ? 'Review' : 'Continue'}
                    </button>
                  )}
                  <button className="flex-1 py-2 px-4 rounded-lg border border-white/20 text-white font-medium hover:bg-white/10 transition-all duration-300">
                    Details
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Selected Module Modal - Simple Preview */}
        {selectedModule && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
            <div className="bg-gray-800 border border-green-500/30 rounded-xl p-6 max-w-2xl w-full max-h-[80vh] overflow-y-auto">
              <div className="flex items-center justify-between mb-4 pb-4 border-b border-white/10">
                <h2 className="text-xl font-bold text-white">{selectedModule.title}</h2>
                <button
                  onClick={() => setSelectedModule(null)}
                  className="text-gray-400 hover:text-white"
                >
                  ✕
                </button>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h4 className="font-semibold text-white mb-3">All Resources</h4>
                  <div className="space-y-2">
                    {selectedModule.resources.map((resource, idx) => (
                      <div key={idx} className="flex items-center gap-3 p-2 rounded bg-white/5 hover:bg-white/10 cursor-pointer">
                        {resource.type === 'video' && <PlayIcon className="h-5 w-5 text-blue-400" />}
                        {resource.type === 'document' && <DocumentTextIcon className="h-5 w-5 text-orange-400" />}
                        {resource.type === 'quiz' && <CheckIcon className="h-5 w-5 text-green-400" />}
                        <div>
                          <p className="text-sm font-medium text-gray-200">{resource.title}</p>
                          <p className="text-xs text-gray-500">{resource.duration || `${resource.questions} questions`}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
                <div>
                  <h4 className="font-semibold text-white mb-3">Course Summary</h4>
                  <div className="space-y-3 text-sm">
                    <div>
                      <p className="text-gray-400">Category</p>
                      <p className="font-medium text-gray-200">{selectedModule.category}</p>
                    </div>
                    <div>
                      <p className="text-gray-400">Duration</p>
                      <p className="font-medium text-gray-200">{selectedModule.duration}</p>
                    </div>
                    <div>
                      <p className="text-gray-400">Difficulty</p>
                      <p className="font-medium text-gray-200 capitalize">{selectedModule.difficulty}</p>
                    </div>
                    <button className="w-full mt-4 py-2 px-4 rounded-lg bg-gradient-to-r from-green-500 to-emerald-500 text-white font-medium hover:shadow-lg hover:shadow-green-500/30 transition-all duration-300">
                      {selectedModule.status === 'completed' ? 'View Certificate' : 'Start Learning'}
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default TrainingSkillLearning;
