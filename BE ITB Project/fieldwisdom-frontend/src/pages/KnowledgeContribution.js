import React, { useState } from 'react';
import {
  BookOpenIcon,
  DocumentPlusIcon,
  CloudArrowUpIcon,
  XMarkIcon,
} from '@heroicons/react/24/outline';

const KnowledgeContribution = () => {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    domain: '',
    tags: '',
    contentType: 'text',
    content: '',
  });
  const [files, setFiles] = useState([]);
  const [loading, setLoading] = useState(false);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleFileChange = (e) => {
    setFiles(Array.from(e.target.files));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      console.log('Knowledge contribution:', { ...formData, files });
      setFormData({
        title: '',
        description: '',
        domain: '',
        tags: '',
        contentType: 'text',
        content: '',
      });
      setFiles([]);
      alert('Knowledge contribution submitted successfully!');
    } catch (error) {
      console.error('Submission failed:', error);
      alert('Failed to submit knowledge contribution');
    } finally {
      setLoading(false);
    }
  };

  const handleClear = () => {
    setFormData({
      title: '',
      description: '',
      domain: '',
      tags: '',
      contentType: 'text',
      content: '',
    });
    setFiles([]);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-black p-8">
      {/* Background Effects */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl"></div>
      </div>

      {/* Header */}
      <div className="relative z-10">
        <div className="flex items-center gap-3 mb-2">
          <div className="w-10 h-10 rounded-lg bg-gradient-to-r from-blue-500 to-cyan-500 flex items-center justify-center shadow-lg shadow-blue-500/30">
            <BookOpenIcon className="h-6 w-6 text-white" />
          </div>
          <h1 className="text-3xl font-bold text-white">Knowledge Contribution</h1>
        </div>
        <p className="text-gray-400">Share your expertise by contributing to the knowledge base</p>
      </div>

      {/* Main Form Card */}
      <div className="relative z-10 mt-8 bg-white/5 backdrop-blur-md border border-white/10 rounded-xl overflow-hidden">
        <div className="bg-gradient-to-r from-blue-500/20 to-cyan-500/20 border-b border-white/10 px-6 py-4">
          <h2 className="text-lg font-semibold text-white flex items-center gap-2">
            <DocumentPlusIcon className="h-5 w-5" />
            Add New Knowledge
          </h2>
        </div>
        <div className="p-6">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Title *</label>
                <input
                  type="text"
                  name="title"
                  value={formData.title}
                  onChange={handleInputChange}
                  placeholder="Enter knowledge title"
                  className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none text-white placeholder-gray-500"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Domain *</label>
                <select
                  name="domain"
                  value={formData.domain}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none text-white"
                  required
                >
                  <option value="" className="bg-gray-800">Select domain</option>
                  <option value="mechanical" className="bg-gray-800">Mechanical</option>
                  <option value="electrical" className="bg-gray-800">Electrical</option>
                  <option value="electronics" className="bg-gray-800">Electronics</option>
                  <option value="civil" className="bg-gray-800">Civil</option>
                  <option value="software" className="bg-gray-800">Software</option>
                  <option value="other" className="bg-gray-800">Other</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Description *</label>
              <textarea
                name="description"
                value={formData.description}
                onChange={handleInputChange}
                rows={4}
                className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none text-white placeholder-gray-500"
                placeholder="Describe the knowledge content"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Tags</label>
              <input
                type="text"
                name="tags"
                value={formData.tags}
                onChange={handleInputChange}
                placeholder="Enter tags separated by commas"
                className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none text-white placeholder-gray-500"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Content Type</label>
              <div className="flex space-x-6">
                <label className="flex items-center cursor-pointer">
                  <input
                    type="radio"
                    name="contentType"
                    value="text"
                    checked={formData.contentType === 'text'}
                    onChange={handleInputChange}
                    className="mr-2 accent-blue-500"
                  />
                  <span className="text-gray-300">Text Description</span>
                </label>
                <label className="flex items-center cursor-pointer">
                  <input
                    type="radio"
                    name="contentType"
                    value="file"
                    checked={formData.contentType === 'file'}
                    onChange={handleInputChange}
                    className="mr-2 accent-blue-500"
                  />
                  <span className="text-gray-300">File Upload</span>
                </label>
              </div>
            </div>

            {formData.contentType === 'text' ? (
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Content *</label>
                <textarea
                  name="content"
                  value={formData.content}
                  onChange={handleInputChange}
                  rows={8}
                  className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none text-white placeholder-gray-500"
                  placeholder="Enter detailed knowledge content, procedures, or solutions"
                  required
                />
              </div>
            ) : (
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Upload Files</label>
                <div className="border-2 border-dashed border-white/20 rounded-lg p-8 text-center hover:border-blue-500/50 transition-colors">
                  <CloudArrowUpIcon className="h-12 w-12 text-gray-500 mx-auto mb-3" />
                  <p className="text-gray-400 mb-2">Drag and drop files here, or click to browse</p>
                  <input
                    type="file"
                    multiple
                    accept=".pdf,.doc,.docx,.jpg,.jpeg,.png"
                    onChange={handleFileChange}
                    className="hidden"
                    id="file-upload"
                  />
                  <label htmlFor="file-upload" className="cursor-pointer inline-block px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
                    Browse Files
                  </label>
                  <p className="text-sm text-gray-500 mt-2">Supported formats: PDF, DOC, DOCX, JPG, PNG</p>
                </div>
                {files.length > 0 && (
                  <div className="mt-4 space-y-2">
                    {files.map((file, index) => (
                      <div key={index} className="flex items-center justify-between bg-white/5 px-4 py-2 rounded-lg border border-white/10">
                        <span className="text-gray-300">📄 {file.name}</span>
                        <button
                          type="button"
                          onClick={() => setFiles(files.filter((_, i) => i !== index))}
                          className="text-red-400 hover:text-red-300"
                        >
                          <XMarkIcon className="h-5 w-5" />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            <div className="flex space-x-4">
              <button
                type="submit"
                disabled={loading}
                className="flex-1 py-3 px-6 bg-gradient-to-r from-blue-500 to-cyan-500 text-white font-medium rounded-lg hover:from-blue-600 hover:to-cyan-600 transition-all shadow-lg shadow-blue-500/30 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {loading ? 'Submitting...' : 'Submit Knowledge'}
              </button>
              <button
                type="button"
                onClick={handleClear}
                className="py-3 px-6 bg-white/10 text-white font-medium rounded-lg hover:bg-white/20 transition-colors border border-white/20"
              >
                Clear Form
              </button>
            </div>
          </form>
        </div>
      </div>

      {/* Guidelines Card */}
      <div className="relative z-10 mt-6 bg-white/5 backdrop-blur-md border border-white/10 rounded-xl overflow-hidden">
        <div className="bg-gradient-to-r from-green-500/20 to-emerald-500/20 border-b border-white/10 px-6 py-4">
          <h2 className="text-lg font-semibold text-white">Contribution Guidelines</h2>
        </div>
        <div className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-sm">
            <div className="space-y-4">
              <div className="bg-white/5 p-4 rounded-lg border border-white/10">
                <h4 className="font-medium text-white mb-2">📝 Text Content</h4>
                <p className="text-gray-400">Provide detailed step-by-step procedures, troubleshooting guides, or technical explanations.</p>
              </div>
              <div className="bg-white/5 p-4 rounded-lg border border-white/10">
                <h4 className="font-medium text-white mb-2">🖼️ Images</h4>
                <p className="text-gray-400">Upload annotated photos, diagrams, or screenshots to illustrate complex procedures.</p>
              </div>
            </div>
            <div className="space-y-4">
              <div className="bg-white/5 p-4 rounded-lg border border-white/10">
                <h4 className="font-medium text-white mb-2">📄 Documents</h4>
                <p className="text-gray-400">Share PDF manuals, technical specifications, or detailed documentation.</p>
              </div>
              <div className="bg-white/5 p-4 rounded-lg border border-white/10">
                <h4 className="font-medium text-white mb-2">🏷️ Tags</h4>
                <p className="text-gray-400">Use relevant keywords to improve searchability in the knowledge base.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default KnowledgeContribution;
