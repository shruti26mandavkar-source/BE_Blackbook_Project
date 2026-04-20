import React, { useState, useEffect, useRef } from 'react';
import { mlService } from '../services/mockData';

const KnowledgeWizard = () => {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    category: '',
    solution: '',
    tools: '',
    safety: '',
    images: [],
    files: [],
    audioRecordings: [],
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isClassifying, setIsClassifying] = useState(false);
  const [classificationResult, setClassificationResult] = useState(null);
  const [isRecording, setIsRecording] = useState(false);
  const [audioBlob, setAudioBlob] = useState(null);
  const mediaRecorderRef = useRef(null);
  const audioChunksRef = useRef([]);

  // Auto-classify when description changes
  useEffect(() => {
    const autoClassify = async () => {
      if (formData.description && formData.description.length > 20) {
        setIsClassifying(true);
        try {
          const result = await mlService.classifyFault(formData.description);
          if (result.success) {
            setClassificationResult(result);
            // Auto-fill category if not already set
            if (!formData.category) {
              setFormData((prev) => ({
                ...prev,
                category: result.suggestedCategory,
              }));
            }
          }
        } catch (error) {
          console.error('Auto-classification failed:', error);
        } finally {
          setIsClassifying(false);
        }
      }
    };

    const timeoutId = setTimeout(autoClassify, 1000);
    return () => clearTimeout(timeoutId);
  }, [formData.description, formData.category]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleFileChange = (e, type) => {
    const files = Array.from(e.target.files);
    setFormData((prev) => ({
      ...prev,
      [type]: [...prev[type], ...files],
    }));
  };

  const removeFile = (index, type) => {
    setFormData((prev) => ({
      ...prev,
      [type]: prev[type].filter((_, i) => i !== index),
    }));
  };

  const startRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const mediaRecorder = new MediaRecorder(stream);
      mediaRecorderRef.current = mediaRecorder;
      audioChunksRef.current = [];

      mediaRecorder.ondataavailable = (event) => {
        audioChunksRef.current.push(event.data);
      };

      mediaRecorder.onstop = () => {
        const blob = new Blob(audioChunksRef.current, { type: 'audio/wav' });
        setAudioBlob(blob);
        const audioFile = new File([blob], `recording-${Date.now()}.wav`, {
          type: 'audio/wav',
        });
        setFormData((prev) => ({
          ...prev,
          audioRecordings: [...prev.audioRecordings, audioFile],
        }));
        stream.getTracks().forEach((track) => track.stop());
      };

      mediaRecorder.start();
      setIsRecording(true);
    } catch (error) {
      console.error('Error starting recording:', error);
      alert('Could not access microphone. Please check permissions.');
    }
  };

  const stopRecording = () => {
    if (mediaRecorderRef.current && isRecording) {
      mediaRecorderRef.current.stop();
      setIsRecording(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const formDataToSend = new FormData();

      // Add text fields
      Object.keys(formData).forEach((key) => {
        if (key !== 'images' && key !== 'files' && key !== 'audioRecordings') {
          formDataToSend.append(key, formData[key]);
        }
      });

      // Add files
      formData.images.forEach((file, index) => {
        formDataToSend.append('images', file);
      });

      formData.files.forEach((file, index) => {
        formDataToSend.append('files', file);
      });

      formData.audioRecordings.forEach((file, index) => {
        formDataToSend.append('audioRecordings', file);
      });

      // Simulate API call to save knowledge case
      console.log('Submitting knowledge case with files:', formData);

      // Show success message
      alert('Knowledge case saved successfully!');

      // Reset form
      setFormData({
        title: '',
        description: '',
        category: '',
        solution: '',
        tools: '',
        safety: '',
        images: [],
        files: [],
        audioRecordings: [],
      });
      setClassificationResult(null);
      setAudioBlob(null);
    } catch (error) {
      console.error('Error saving knowledge case:', error);
      alert('Error saving knowledge case. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const categories = ['plumbing', 'electrical', 'hvac', 'structural', 'appliance', 'safety', 'general'];

  return (
    <div
      className="min-h-screen bg-transparent p-6"
      style={{
        backgroundImage:
          'url(https://www.workyard.com/wp-content/uploads/2024/05/time-clock-apps-for-small-business-1024x585.jpeg)',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }}
    >
      <div className="max-w-4xl mx-auto space-y-6 bg-white bg-opacity-40 backdrop-blur-md p-6 rounded-lg">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Knowledge Wizard</h1>
          <p className="text-gray-600 mt-2">Capture expert knowledge and solutions for field technicians</p>
        </div>

        {/* AI Classification Banner */}
        {isClassifying && (
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
            <div className="flex items-center">
              <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-blue-600 mr-3"></div>
              <p className="text-blue-700">🤖 AI is analyzing your description...</p>
            </div>
          </div>
        )}

        {classificationResult && !isClassifying && (
          <div className="bg-green-50 border border-green-200 rounded-lg p-4">
            <div className="flex justify-between items-start">
              <div>
                <p className="text-green-800 font-medium">
                  ✅ AI Suggested Category: <span className="capitalize">{classificationResult.suggestedCategory}</span>
                </p>
                <p className="text-green-600 text-sm mt-1">
                  Confidence: {(classificationResult.confidence * 100).toFixed(1)}%
                </p>
              </div>
              <button onClick={() => setClassificationResult(null)} className="text-green-600 hover:text-green-800">
                ×
              </button>
            </div>
          </div>
        )}

        {/* Knowledge Capture Form */}
        <div className="bg-white shadow rounded-lg p-6">
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Title */}
            <div>
              <label htmlFor="title" className="block text-sm font-medium text-gray-700 mb-2">
                Case Title *
              </label>
              <input
                type="text"
                id="title"
                name="title"
                required
                value={formData.title}
                onChange={handleInputChange}
                className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                placeholder="e.g., Fixing Leaking Copper Pipes"
              />
            </div>

            {/* Description */}
            <div>
              <label htmlFor="description" className="block text-sm font-medium text-gray-700 mb-2">
                Problem Description *
              </label>
              <textarea
                id="description"
                name="description"
                required
                rows={4}
                value={formData.description}
                onChange={handleInputChange}
                className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                placeholder="Describe the problem in detail. Our AI will automatically suggest a category..."
              />
              <p className="text-sm text-gray-500 mt-1">
                {formData.description.length > 20 ? '🤖 AI analysis active' : 'Type more details for AI analysis'}
              </p>
            </div>

            {/* Category */}
            <div>
              <label htmlFor="category" className="block text-sm font-medium text-gray-700 mb-2">
                Category *
              </label>
              <select
                id="category"
                name="category"
                required
                value={formData.category}
                onChange={handleInputChange}
                className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              >
                <option value="">Select a category</option>
                {categories.map((cat) => (
                  <option key={cat} value={cat} className="capitalize">
                    {cat}
                  </option>
                ))}
              </select>
              {classificationResult && (
                <p className="text-sm text-green-600 mt-1">
                  💡 AI suggests:{' '}
                  <span className="capitalize font-medium">{classificationResult.suggestedCategory}</span>
                </p>
              )}
            </div>

            {/* Solution Steps */}
            <div>
              <label htmlFor="solution" className="block text-sm font-medium text-gray-700 mb-2">
                Solution Steps *
              </label>
              <textarea
                id="solution"
                name="solution"
                required
                rows={6}
                value={formData.solution}
                onChange={handleInputChange}
                className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                placeholder="Provide step-by-step solution instructions..."
              />
              <p className="text-sm text-gray-500 mt-1">Be detailed and clear for field technicians</p>
            </div>

            {/* Tools Required */}
            <div>
              <label htmlFor="tools" className="block text-sm font-medium text-gray-700 mb-2">
                Tools Required
              </label>
              <input
                type="text"
                id="tools"
                name="tools"
                value={formData.tools}
                onChange={handleInputChange}
                className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                placeholder="e.g., wrench, screwdriver, voltage tester (comma separated)"
              />
            </div>

            {/* Safety Precautions */}
            <div>
              <label htmlFor="safety" className="block text-sm font-medium text-gray-700 mb-2">
                Safety Precautions
              </label>
              <textarea
                id="safety"
                name="safety"
                rows={3}
                value={formData.safety}
                onChange={handleInputChange}
                className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                placeholder="Important safety warnings and precautions..."
              />
            </div>

            {/* File Uploads Section */}
            <div className="space-y-6">
              <h3 className="text-lg font-medium text-gray-900">📎 Supporting Files</h3>

              {/* Image Upload */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Images</label>
                <input
                  type="file"
                  multiple
                  accept="image/*"
                  onChange={(e) => handleFileChange(e, 'images')}
                  className="block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100"
                />
                {formData.images.length > 0 && (
                  <div className="mt-2 space-y-1">
                    {formData.images.map((file, index) => (
                      <div key={index} className="flex items-center justify-between bg-gray-50 p-2 rounded">
                        <span className="text-sm text-gray-700">{file.name}</span>
                        <button
                          type="button"
                          onClick={() => removeFile(index, 'images')}
                          className="text-red-500 hover:text-red-700"
                        >
                          ×
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Document Upload */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Documents & Files</label>
                <input
                  type="file"
                  multiple
                  accept=".pdf,.doc,.docx,.txt,.xlsx,.pptx"
                  onChange={(e) => handleFileChange(e, 'files')}
                  className="block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-green-50 file:text-green-700 hover:file:bg-green-100"
                />
                {formData.files.length > 0 && (
                  <div className="mt-2 space-y-1">
                    {formData.files.map((file, index) => (
                      <div key={index} className="flex items-center justify-between bg-gray-50 p-2 rounded">
                        <span className="text-sm text-gray-700">{file.name}</span>
                        <button
                          type="button"
                          onClick={() => removeFile(index, 'files')}
                          className="text-red-500 hover:text-red-700"
                        >
                          ×
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Audio Recording */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Voice Recordings</label>
                <div className="flex space-x-2">
                  {!isRecording ? (
                    <button
                      type="button"
                      onClick={startRecording}
                      className="px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors"
                    >
                      🎤 Start Recording
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={stopRecording}
                      className="px-4 py-2 bg-gray-500 text-white rounded-lg hover:bg-gray-600 transition-colors"
                    >
                      ⏹️ Stop Recording
                    </button>
                  )}
                </div>
                {formData.audioRecordings.length > 0 && (
                  <div className="mt-2 space-y-1">
                    {formData.audioRecordings.map((file, index) => (
                      <div key={index} className="flex items-center justify-between bg-gray-50 p-2 rounded">
                        <span className="text-sm text-gray-700">{file.name}</span>
                        <audio controls className="h-8">
                          <source src={URL.createObjectURL(file)} type="audio/wav" />
                        </audio>
                        <button
                          type="button"
                          onClick={() => removeFile(index, 'audioRecordings')}
                          className="text-red-500 hover:text-red-700 ml-2"
                        >
                          ×
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>

            {/* Form Actions */}
            <div className="flex justify-end space-x-4 pt-6 border-t border-gray-200">
              <button
                type="button"
                onClick={() => {
                  setFormData({
                    title: '',
                    description: '',
                    category: '',
                    solution: '',
                    tools: '',
                    safety: '',
                    images: [],
                    files: [],
                    audioRecordings: [],
                  });
                  setClassificationResult(null);
                  setAudioBlob(null);
                }}
                className="px-6 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors"
              >
                Clear Form
              </button>
              <button
                type="submit"
                disabled={isSubmitting}
                className="px-6 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 disabled:bg-blue-300 disabled:cursor-not-allowed transition-colors"
              >
                {isSubmitting ? 'Saving...' : 'Save Knowledge Case'}
              </button>
            </div>
          </form>
        </div>

        {/* Quick Tips */}
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
          <h3 className="text-lg font-medium text-blue-900 mb-3">💡 Knowledge Capture Tips</h3>
          <ul className="text-blue-800 space-y-2 text-sm">
            <li>• Be specific and detailed in your problem descriptions</li>
            <li>• Include step-by-step solutions with clear instructions</li>
            <li>• Mention any special tools or equipment needed</li>
            <li>• Always include safety precautions and warnings</li>
            <li>• The AI will help categorize your cases automatically</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default KnowledgeWizard;
