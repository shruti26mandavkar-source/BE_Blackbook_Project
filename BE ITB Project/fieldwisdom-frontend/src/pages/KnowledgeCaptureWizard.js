import React, { useState } from 'react';
import {
  LightBulbIcon,
  ChevronRightIcon,
  CheckIcon,
  ChevronLeftIcon,
  DocumentTextIcon,
  BeakerIcon,
  ShieldCheckIcon,
  TagIcon,
} from '@heroicons/react/24/outline';

const KnowledgeCaptureWizard = () => {
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState({
    title: '',
    category: '',
    problemStatement: '',
    solution: '',
    stepsInvolved: '',
    tools: '',
    precautions: '',
    successCriteria: '',
    tags: '',
    difficulty: 'intermediate',
  });

  const steps = [
    { number: 1, label: 'Problem', description: 'Define the issue', icon: DocumentTextIcon },
    { number: 2, label: 'Solution', description: 'Detail the fix', icon: BeakerIcon },
    { number: 3, label: 'Implementation', description: 'How-to steps', icon: ShieldCheckIcon },
    { number: 4, label: 'Validation', description: 'Quality check', icon: CheckIcon },
  ];

  const categories = [
    'Electrical',
    'Mechanical',
    'HVAC',
    'Plumbing',
    'Safety',
    'Maintenance',
    'Troubleshooting',
    'Other',
  ];

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = () => {
    console.log('Submitting knowledge article:', formData);
    alert('Knowledge article submitted successfully for review!');
    setFormData({
      title: '', category: '', problemStatement: '', solution: '',
      stepsInvolved: '', tools: '', precautions: '', successCriteria: '', tags: '', difficulty: 'intermediate',
    });
    setCurrentStep(1);
  };

  const canProceed = () => {
    if (currentStep === 1) return formData.title && formData.category && formData.problemStatement;
    if (currentStep === 2) return formData.solution && formData.successCriteria;
    if (currentStep === 3) return formData.stepsInvolved && formData.tools && formData.precautions;
    return true;
  };

  const progress = (currentStep / 4) * 100;

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-black p-8">
      {/* Background Effects */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-orange-500/10 rounded-full blur-3xl"></div>
      </div>

      {/* Header */}
      <div className="relative z-10">
        <div className="flex items-center gap-3 mb-2">
          <div className="w-10 h-10 rounded-lg bg-gradient-to-r from-amber-500 to-orange-500 flex items-center justify-center shadow-lg shadow-amber-500/30">
            <LightBulbIcon className="h-6 w-6 text-white" />
          </div>
          <h1 className="text-3xl font-bold text-white">Knowledge Capture Wizard</h1>
        </div>
        <p className="text-gray-400">Capture and document field knowledge for the knowledge base</p>
      </div>

      {/* Progress Bar */}
      <div className="relative z-10 mt-6">
        <div className="flex justify-between items-center mb-2">
          <span className="text-sm text-gray-400">Progress</span>
          <span className="text-sm font-medium text-amber-400">{Math.round(progress)}%</span>
        </div>
        <div className="h-2 bg-gray-700 rounded-full overflow-hidden">
          <div 
            className="h-full bg-gradient-to-r from-amber-500 to-orange-500 transition-all duration-500"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      {/* Step Indicators */}
      <div className="relative z-10 flex justify-between mt-8">
        {steps.map((step, idx) => {
          const Icon = step.icon;
          const isActive = currentStep === step.number;
          const isCompleted = currentStep > step.number;
          
          return (
            <div key={step.number} className="flex flex-col items-center flex-1 relative">
              <div 
                className={`w-14 h-14 rounded-xl flex items-center justify-center transition-all duration-300 ${
                  isCompleted 
                    ? 'bg-gradient-to-r from-green-500 to-emerald-500 shadow-lg shadow-green-500/30' 
                    : isActive
                      ? 'bg-gradient-to-r from-amber-500 to-orange-500 shadow-lg shadow-amber-500/30'
                      : 'bg-gray-700/50 border border-gray-600'
                }`}
              >
                {isCompleted ? (
                  <CheckIcon className="h-7 w-7 text-white" />
                ) : (
                  <Icon className={`h-7 w-7 ${isActive ? 'text-white' : 'text-gray-400'}`} />
                )}
              </div>
              <p className={`mt-2 text-sm font-medium ${isActive || isCompleted ? 'text-white' : 'text-gray-500'}`}>
                {step.label}
              </p>
              <p className="text-xs text-gray-500">{step.description}</p>
              
              {/* Connector Line */}
              {idx < steps.length - 1 && (
                <div 
                  className={`absolute top-7 left-1/2 w-full h-0.5 transition-colors duration-300 ${
                    isCompleted ? 'bg-green-500' : 'bg-gray-700'
                  }`}
                  style={{ transform: 'translateX(50%)', width: 'calc(100% - 80px)' }}
                />
              )}
            </div>
          );
        })}
      </div>

      {/* Form Content */}
      <div className="relative z-10 mt-8 bg-white/5 backdrop-blur-md border border-white/10 rounded-xl overflow-hidden">
        {/* Step Header */}
        <div className="bg-gradient-to-r from-amber-500/20 to-orange-500/20 border-b border-white/10 px-6 py-4">
          <h2 className="text-xl font-semibold text-white">
            Step {currentStep}: {steps[currentStep - 1].label}
          </h2>
          <p className="text-gray-400 text-sm mt-1">
            {currentStep === 1 && "Define the problem or issue you encountered"}
            {currentStep === 2 && "Describe the solution and how it was implemented"}
            {currentStep === 3 && "Provide step-by-step instructions"}
            {currentStep === 4 && "Review and submit your knowledge article"}
          </p>
        </div>

        {/* Form Fields */}
        <div className="p-6 space-y-6">
          {currentStep === 1 && (
            <>
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Knowledge Title <span className="text-red-400">*</span>
                </label>
                <input
                  type="text"
                  name="title"
                  value={formData.title}
                  onChange={handleInputChange}
                  placeholder="e.g., How to Replace a Faulty HVAC Compressor"
                  className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent outline-none text-white placeholder-gray-500"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Category <span className="text-red-400">*</span>
                  </label>
                  <select
                    name="category"
                    value={formData.category}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent outline-none text-white"
                  >
                    <option value="" className="bg-gray-800">Select category</option>
                    {categories.map((cat) => (
                      <option key={cat} value={cat} className="bg-gray-800">
                        {cat}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Difficulty Level <span className="text-red-400">*</span>
                  </label>
                  <select
                    name="difficulty"
                    value={formData.difficulty}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent outline-none text-white"
                  >
                    <option value="beginner" className="bg-gray-800">Beginner</option>
                    <option value="intermediate" className="bg-gray-800">Intermediate</option>
                    <option value="advanced" className="bg-gray-800">Advanced</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Problem Statement <span className="text-red-400">*</span>
                </label>
                <textarea
                  name="problemStatement"
                  value={formData.problemStatement}
                  onChange={handleInputChange}
                  rows="4"
                  placeholder="Describe the problem in detail. What happened? What was the initial situation?"
                  className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent outline-none text-white placeholder-gray-500 resize-none"
                />
              </div>
            </>
          )}

          {currentStep === 2 && (
            <>
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Solution Approach <span className="text-red-400">*</span>
                </label>
                <textarea
                  name="solution"
                  value={formData.solution}
                  onChange={handleInputChange}
                  rows="4"
                  placeholder="Describe your solution approach in detail..."
                  className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent outline-none text-white placeholder-gray-500 resize-none"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Success Criteria <span className="text-red-400">*</span>
                </label>
                <textarea
                  name="successCriteria"
                  value={formData.successCriteria}
                  onChange={handleInputChange}
                  rows="3"
                  placeholder="What indicates success? (e.g., temperature back to normal, no error codes)"
                  className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent outline-none text-white placeholder-gray-500 resize-none"
                />
              </div>
            </>
          )}

          {currentStep === 3 && (
            <>
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Step-by-Step Instructions <span className="text-red-400">*</span>
                </label>
                <textarea
                  name="stepsInvolved"
                  value={formData.stepsInvolved}
                  onChange={handleInputChange}
                  rows="5"
                  placeholder="1. First step - describe action&#10;2. Second step - describe action&#10;3. Third step - describe action"
                  className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent outline-none text-white placeholder-gray-500 resize-none font-mono"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Tools Required <span className="text-red-400">*</span>
                  </label>
                  <textarea
                    name="tools"
                    value={formData.tools}
                    onChange={handleInputChange}
                    rows="3"
                    placeholder="List tools and equipment needed"
                    className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent outline-none text-white placeholder-gray-500 resize-none"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Safety Precautions <span className="text-red-400">*</span>
                  </label>
                  <textarea
                    name="precautions"
                    value={formData.precautions}
                    onChange={handleInputChange}
                    rows="3"
                    placeholder="Important safety measures to follow"
                    className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent outline-none text-white placeholder-gray-500 resize-none"
                  />
                </div>
              </div>
            </>
          )}

          {currentStep === 4 && (
            <>
              {/* Review Summary */}
              <div className="bg-gradient-to-r from-green-500/10 to-emerald-500/10 border border-green-500/20 rounded-xl p-6">
                <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
                  <CheckIcon className="h-5 w-5 text-green-400" />
                  Review Your Knowledge Article
                </h3>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                  <div className="bg-white/5 rounded-lg p-4 border border-white/10">
                    <p className="text-gray-400 mb-1">Title</p>
                    <p className="text-white font-medium">{formData.title || 'Not provided'}</p>
                  </div>
                  <div className="bg-white/5 rounded-lg p-4 border border-white/10">
                    <p className="text-gray-400 mb-1">Category</p>
                    <p className="text-white font-medium">{formData.category || 'Not selected'}</p>
                  </div>
                  <div className="bg-white/5 rounded-lg p-4 border border-white/10">
                    <p className="text-gray-400 mb-1">Difficulty</p>
                    <p className="text-white font-medium capitalize">{formData.difficulty}</p>
                  </div>
                  <div className="bg-white/5 rounded-lg p-4 border border-white/10">
                    <p className="text-gray-400 mb-1">Tags</p>
                    <p className="text-white font-medium">{formData.tags || 'No tags'}</p>
                  </div>
                </div>
              </div>

              {/* Problem & Solution Preview */}
              <div className="bg-white/5 rounded-lg p-4 border border-white/10 space-y-3">
                <div>
                  <p className="text-amber-400 text-sm font-semibold mb-1">Problem Statement</p>
                  <p className="text-gray-300 text-sm">{formData.problemStatement || 'Not provided'}</p>
                </div>
                <div>
                  <p className="text-green-400 text-sm font-semibold mb-1">Solution</p>
                  <p className="text-gray-300 text-sm">{formData.solution || 'Not provided'}</p>
                </div>
              </div>

              {/* Success Message */}
              <div className="bg-gradient-to-r from-green-500/20 to-emerald-500/20 border border-green-500/30 rounded-xl p-6 text-center">
                <CheckIcon className="h-12 w-12 text-green-400 mx-auto mb-2" />
                <p className="text-green-300 font-semibold">Ready to submit your knowledge article!</p>
                <p className="text-green-400/70 text-sm mt-1">
                  Your contribution will be reviewed by the team before publishing.
                </p>
              </div>

              {/* Tags Input */}
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2 flex items-center gap-2">
                  <TagIcon className="h-4 w-4" />
                  Tags <span className="text-gray-500">(comma-separated)</span>
                </label>
                <input
                  type="text"
                  name="tags"
                  value={formData.tags}
                  onChange={handleInputChange}
                  placeholder="e.g., HVAC, repair, compressor, troubleshooting"
                  className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent outline-none text-white placeholder-gray-500"
                />
              </div>
            </>
          )}
        </div>

        {/* Navigation Buttons */}
        <div className="flex justify-between gap-4 mt-6 p-6 border-t border-white/10 bg-white/5">
          <button
            onClick={() => setCurrentStep((prev) => Math.max(1, prev - 1))}
            disabled={currentStep === 1}
            className="flex items-center gap-2 px-6 py-3 border border-white/20 text-gray-300 rounded-lg font-medium hover:bg-white/10 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
          >
            <ChevronLeftIcon className="h-5 w-5" />
            Previous
          </button>

          {currentStep < 4 ? (
            <button
              onClick={() => setCurrentStep((prev) => Math.min(4, prev + 1))}
              disabled={!canProceed()}
              className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-amber-500 to-orange-500 text-white rounded-lg font-medium hover:shadow-lg hover:shadow-amber-500/30 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
            >
              Next <ChevronRightIcon className="h-5 w-5" />
            </button>
          ) : (
            <button
              onClick={handleSubmit}
              className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-green-500 to-emerald-500 text-white rounded-lg font-bold hover:shadow-lg hover:shadow-green-500/30 transition-all"
            >
              <CheckIcon className="h-5 w-5" /> Submit Knowledge
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default KnowledgeCaptureWizard;
