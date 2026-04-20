import React, { useState } from 'react';
import {
  AcademicCapIcon,
  PlayCircleIcon,
  ClipboardDocumentCheckIcon,
  UserPlusIcon,
  DocumentArrowUpIcon,
  ChatBubbleLeftIcon,
  CheckCircleIcon,
  ClockIcon,
  BookOpenIcon,
  VideoCameraIcon,
  DocumentTextIcon,
  PlusIcon,
  XMarkIcon,
} from '@heroicons/react/24/outline';

const TrainingKnowledgeTransfer = () => {
  const [activeTab, setActiveTab] = useState('assign');
  const [showUploadModal, setShowUploadModal] = useState(false);
  const [showAssignModal, setShowAssignModal] = useState(false);

  // Training modules data
  const [trainingModules] = useState([
    {
      id: 'TRN-001',
      title: 'Electrical Safety Fundamentals',
      category: 'Safety',
      duration: '2 hours',
      difficulty: 'Beginner',
      status: 'Active',
      enrolled: 12,
      completed: 8,
      modules: 5,
    },
    {
      id: 'TRN-002',
      title: 'HVAC System Maintenance',
      category: 'Technical',
      duration: '4 hours',
      difficulty: 'Intermediate',
      status: 'Active',
      enrolled: 15,
      completed: 10,
      modules: 8,
    },
    {
      id: 'TRN-003',
      title: 'Advanced Plumbing Techniques',
      category: 'Technical',
      duration: '3 hours',
      difficulty: 'Advanced',
      status: 'Active',
      enrolled: 8,
      completed: 5,
      modules: 6,
    },
    {
      id: 'TRN-004',
      title: 'Customer Communication Skills',
      category: 'Soft Skills',
      duration: '1.5 hours',
      difficulty: 'Beginner',
      status: 'Active',
      enrolled: 20,
      completed: 18,
      modules: 4,
    },
  ]);

  // Junior technicians data
  const [juniorTechnicians] = useState([
    { id: 1, name: 'Amit Singh', avatar: '👨‍🔧', skills: ['Electrical', 'HVAC'], assigned: 3, completed: 1 },
    { id: 2, name: 'Priya Sharma', avatar: '👩‍🔧', skills: ['Plumbing', 'Electrical'], assigned: 2, completed: 2 },
    { id: 3, name: 'Rajesh Patel', avatar: '👨‍💼', skills: ['HVAC', 'Mechanical'], assigned: 4, completed: 1 },
    { id: 4, name: 'Nisha Kumar', avatar: '👩‍💻', skills: ['Electrical', 'Plumbing'], assigned: 2, completed: 0 },
  ]);

  // Tutorials & SOPs data
  const [tutorials] = useState([
    {
      id: 'TUT-001',
      title: 'How to Replace a Circuit Breaker',
      type: 'Video',
      duration: '15 min',
      views: 45,
      category: 'Electrical',
    },
    {
      id: 'TUT-002',
      title: 'AC Unit Troubleshooting Guide',
      type: 'Document',
      duration: 'PDF',
      views: 78,
      category: 'HVAC',
    },
    {
      id: 'TUT-003',
      title: 'Pipe Fitting Best Practices',
      type: 'Video',
      duration: '20 min',
      views: 32,
      category: 'Plumbing',
    },
    {
      id: 'TUT-004',
      title: 'Safety Protocols for High Voltage Work',
      type: 'SOP',
      duration: 'PDF',
      views: 120,
      category: 'Safety',
    },
  ]);

  const [selectedModule, setSelectedModule] = useState(null);
  const [selectedTechnician, setSelectedTechnician] = useState(null);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-black p-8">
      {/* Background Effects */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-pink-500/10 rounded-full blur-3xl"></div>
      </div>

      {/* Header */}
      <div className="relative z-10">
        <div className="flex items-center gap-3 mb-2">
          <div className="w-10 h-10 rounded-lg bg-gradient-to-r from-purple-500 to-pink-500 flex items-center justify-center shadow-lg shadow-purple-500/30">
            <AcademicCapIcon className="h-6 w-6 text-white" />
          </div>
          <h1 className="text-3xl font-bold text-white">Training & Knowledge Transfer</h1>
        </div>
        <p className="text-gray-400">Assign training, upload tutorials, and guide junior technicians</p>
      </div>

      {/* Tab Navigation */}
      <div className="relative z-10 flex gap-2 mt-6">
        {[
          { id: 'assign', label: 'Assign Training', icon: UserPlusIcon },
          { id: 'upload', label: 'Upload Tutorials', icon: DocumentArrowUpIcon },
          { id: 'guide', label: 'Guide Juniors', icon: ChatBubbleLeftIcon },
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-all ${
              activeTab === tab.id
                ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-lg shadow-purple-500/30'
                : 'bg-white/5 text-gray-400 hover:bg-white/10 border border-white/10'
            }`}
          >
            <tab.icon className="h-5 w-5" />
            {tab.label}
          </button>
        ))}
      </div>

      {/* Content */}
      <div className="relative z-10 mt-6">
        {/* ASSIGN TRAINING TAB */}
        {activeTab === 'assign' && (
          <div className="space-y-6">
            {/* Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-xl p-4">
                <p className="text-gray-400 text-sm">Total Modules</p>
                <p className="text-2xl font-bold text-white mt-1">{trainingModules.length}</p>
              </div>
              <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-xl p-4">
                <p className="text-purple-400 text-sm">Active Enrollments</p>
                <p className="text-2xl font-bold text-purple-400 mt-1">55</p>
              </div>
              <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-xl p-4">
                <p className="text-green-400 text-sm">Completed</p>
                <p className="text-2xl font-bold text-green-400 mt-1">41</p>
              </div>
              <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-xl p-4">
                <p className="text-pink-400 text-sm">Juniors</p>
                <p className="text-2xl font-bold text-pink-400 mt-1">{juniorTechnicians.length}</p>
              </div>
            </div>

            {/* Training Modules */}
            <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-xl overflow-hidden">
              <div className="bg-gradient-to-r from-purple-500/20 to-pink-500/20 border-b border-white/10 px-6 py-4">
                <div className="flex items-center justify-between">
                  <h2 className="text-lg font-semibold text-white">Available Training Modules</h2>
                  <button
                    onClick={() => setShowAssignModal(true)}
                    className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-lg font-medium hover:shadow-lg hover:shadow-purple-500/30 transition-all"
                  >
                    <PlusIcon className="h-5 w-5" />
                    Assign Module
                  </button>
                </div>
              </div>
              <div className="p-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {trainingModules.map((module) => (
                    <div
                      key={module.id}
                      className="bg-white/5 border border-white/10 rounded-xl p-4 hover:border-purple-500/30 transition-all cursor-pointer"
                      onClick={() => setSelectedModule(module)}
                    >
                      <div className="flex items-start justify-between mb-3">
                        <div>
                          <h3 className="font-semibold text-white">{module.title}</h3>
                          <p className="text-sm text-gray-400">{module.category} • {module.difficulty}</p>
                        </div>
                        <span className="px-2 py-1 bg-green-500/20 text-green-400 text-xs rounded-full">
                          {module.status}
                        </span>
                      </div>
                      <div className="flex items-center gap-4 text-sm text-gray-400">
                        <span className="flex items-center gap-1">
                          <ClockIcon className="h-4 w-4" />
                          {module.duration}
                        </span>
                        <span className="flex items-center gap-1">
                          <BookOpenIcon className="h-4 w-4" />
                          {module.modules} modules
                        </span>
                      </div>
                      <div className="mt-3 pt-3 border-t border-white/10">
                        <div className="flex justify-between text-sm">
                          <span className="text-gray-400">Enrolled: {module.enrolled}</span>
                          <span className="text-green-400">Completed: {module.completed}</span>
                        </div>
                        <div className="w-full bg-gray-700/50 rounded-full h-2 mt-2">
                          <div
                            className="bg-gradient-to-r from-purple-500 to-pink-500 h-2 rounded-full"
                            style={{ width: `${(module.completed / module.enrolled) * 100}%` }}
                          />
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* UPLOAD TUTORIALS TAB */}
        {activeTab === 'upload' && (
          <div className="space-y-6">
            {/* Upload Button */}
            <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-xl p-6">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-lg font-semibold text-white">Upload Tutorials & SOPs</h2>
                  <p className="text-sm text-gray-400 mt-1">Share knowledge through videos, documents, and standard procedures</p>
                </div>
                <button
                  onClick={() => setShowUploadModal(true)}
                  className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-lg font-medium hover:shadow-lg hover:shadow-purple-500/30 transition-all"
                >
                  <DocumentArrowUpIcon className="h-5 w-5" />
                  Upload New
                </button>
              </div>
            </div>

            {/* Tutorials Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {tutorials.map((tutorial) => (
                <div
                  key={tutorial.id}
                  className="bg-white/5 backdrop-blur-md border border-white/10 rounded-xl p-4 hover:border-purple-500/30 transition-all"
                >
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-lg bg-gradient-to-r from-purple-500/20 to-pink-500/20 flex items-center justify-center">
                      {tutorial.type === 'Video' ? (
                        <VideoCameraIcon className="h-6 w-6 text-purple-400" />
                      ) : (
                        <DocumentTextIcon className="h-6 w-6 text-pink-400" />
                      )}
                    </div>
                    <div className="flex-1">
                      <h3 className="font-semibold text-white">{tutorial.title}</h3>
                      <div className="flex items-center gap-3 mt-2 text-sm text-gray-400">
                        <span className="px-2 py-0.5 bg-purple-500/20 text-purple-400 rounded">
                          {tutorial.type}
                        </span>
                        <span>{tutorial.duration}</span>
                        <span>{tutorial.views} views</span>
                      </div>
                      <p className="text-sm text-gray-500 mt-2">{tutorial.category}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* GUIDE JUNIORS TAB */}
        {activeTab === 'guide' && (
          <div className="space-y-6">
            {/* Junior Technicians */}
            <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-xl overflow-hidden">
              <div className="bg-gradient-to-r from-purple-500/20 to-pink-500/20 border-b border-white/10 px-6 py-4">
                <h2 className="text-lg font-semibold text-white">Junior Technicians Under Guidance</h2>
              </div>
              <div className="p-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {juniorTechnicians.map((tech) => (
                    <div
                      key={tech.id}
                      className="bg-white/5 border border-white/10 rounded-xl p-4 hover:border-purple-500/30 transition-all cursor-pointer"
                      onClick={() => setSelectedTechnician(tech)}
                    >
                      <div className="flex items-center gap-4">
                        <span className="text-3xl">{tech.avatar}</span>
                        <div className="flex-1">
                          <h3 className="font-semibold text-white">{tech.name}</h3>
                          <div className="flex flex-wrap gap-1 mt-2">
                            {tech.skills.map((skill, idx) => (
                              <span key={idx} className="px-2 py-0.5 bg-purple-500/20 text-purple-400 text-xs rounded">
                                {skill}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>
                      <div className="mt-4 pt-4 border-t border-white/10">
                        <div className="flex justify-between text-sm">
                          <span className="text-gray-400">Assigned: {tech.assigned}</span>
                          <span className="text-green-400">Completed: {tech.completed}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Mentorship Actions */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-xl p-4 text-center">
                <ChatBubbleLeftIcon className="h-8 w-8 text-purple-400 mx-auto mb-2" />
                <h3 className="font-semibold text-white">Schedule Mentorship</h3>
                <p className="text-sm text-gray-400 mt-1">Book one-on-one sessions</p>
              </div>
              <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-xl p-4 text-center">
                <VideoCameraIcon className="h-8 w-8 text-pink-400 mx-auto mb-2" />
                <h3 className="font-semibold text-white">Live Demo</h3>
                <p className="text-sm text-gray-400 mt-1">Conduct live training sessions</p>
              </div>
              <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-xl p-4 text-center">
                <DocumentTextIcon className="h-8 w-8 text-purple-400 mx-auto mb-2" />
                <h3 className="font-semibold text-white">Provide Feedback</h3>
                <p className="text-sm text-gray-400 mt-1">Review and rate progress</p>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Upload Modal */}
      {showUploadModal && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-gray-800 border border-white/10 rounded-xl w-full max-w-md">
            <div className="flex items-center justify-between p-4 border-b border-white/10">
              <h3 className="text-lg font-semibold text-white">Upload Tutorial/SOP</h3>
              <button onClick={() => setShowUploadModal(false)} className="text-gray-400 hover:text-white">
                <XMarkIcon className="h-6 w-6" />
              </button>
            </div>
            <div className="p-4 space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Title</label>
                <input
                  type="text"
                  placeholder="Enter tutorial title"
                  className="w-full px-4 py-2 bg-white/5 border border-white/10 rounded-lg text-white"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Type</label>
                <select className="w-full px-4 py-2 bg-white/5 border border-white/10 rounded-lg text-white">
                  <option>Video</option>
                  <option>Document</option>
                  <option>SOP</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Category</label>
                <select className="w-full px-4 py-2 bg-white/5 border border-white/10 rounded-lg text-white">
                  <option>Electrical</option>
                  <option>HVAC</option>
                  <option>Plumbing</option>
                  <option>Safety</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">File</label>
                <div className="border-2 border-dashed border-white/20 rounded-lg p-8 text-center">
                  <DocumentArrowUpIcon className="h-10 w-10 text-gray-400 mx-auto mb-2" />
                  <p className="text-gray-400">Drop file here or click to upload</p>
                </div>
              </div>
              <button
                onClick={() => setShowUploadModal(false)}
                className="w-full py-2 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-lg font-medium"
              >
                Upload
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Assign Module Modal */}
      {showAssignModal && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-gray-800 border border-white/10 rounded-xl w-full max-w-md">
            <div className="flex items-center justify-between p-4 border-b border-white/10">
              <h3 className="text-lg font-semibold text-white">Assign Training Module</h3>
              <button onClick={() => setShowAssignModal(false)} className="text-gray-400 hover:text-white">
                <XMarkIcon className="h-6 w-6" />
              </button>
            </div>
            <div className="p-4 space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Select Module</label>
                <select className="w-full px-4 py-2 bg-white/5 border border-white/10 rounded-lg text-white">
                  {trainingModules.map((mod) => (
                    <option key={mod.id} value={mod.id}>{mod.title}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Select Junior Technician</label>
                <select className="w-full px-4 py-2 bg-white/5 border border-white/10 rounded-lg text-white">
                  {juniorTechnicians.map((tech) => (
                    <option key={tech.id} value={tech.id}>{tech.name}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Due Date</label>
                <input
                  type="date"
                  className="w-full px-4 py-2 bg-white/5 border border-white/10 rounded-lg text-white"
                />
              </div>
              <button
                onClick={() => setShowAssignModal(false)}
                className="w-full py-2 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-lg font-medium"
              >
                Assign Module
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default TrainingKnowledgeTransfer;
