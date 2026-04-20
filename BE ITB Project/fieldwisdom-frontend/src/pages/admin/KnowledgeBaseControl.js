import React, { useState } from 'react';
import {
  CheckCircleIcon,
  TrashIcon,
  PencilSquareIcon,
  MagnifyingGlassIcon,
  XMarkIcon,
  EyeIcon,
  ClockIcon,
  DocumentTextIcon,
  TagIcon,
  UserIcon,
  ExclamationTriangleIcon,
  CheckIcon,
  XCircleIcon,
  ArrowPathIcon,
} from '@heroicons/react/24/outline';
import { Card, CardHeader, CardContent } from '../../components/ui/Card';
import Button from '../../components/ui/Button';
import Sidebar from '../../components/Sidebar';
import Navbar from '../../components/Navbar';

// Mock data for knowledge base articles
// Mock data for knowledge base articles with updated Indian authors
const initialArticles = [
  { id: 1, title: 'Pipe Leak Repair Guide', category: 'plumbing', author: 'Arjun Mehta', status: 'approved', createdAt: '2024-01-15', views: 1234 },
  { id: 2, title: 'Electrical Outlet Troubleshooting', category: 'electrical', author: 'Ananya Iyer', status: 'pending', createdAt: '2024-02-20', views: 856 },
  { id: 3, title: 'HVAC Maintenance Checklist', category: 'hvac', author: 'Ishaan Sharma', status: 'approved', createdAt: '2024-03-10', views: 2341 },
  { id: 4, title: 'Safety Protocol for High Voltage', category: 'safety', author: 'Deepika Rao', status: 'rejected', createdAt: '2024-01-25', views: 567 },
  { id: 5, title: 'Appliance Installation Guide', category: 'appliance', author: 'Vikram Singh', status: 'approved', createdAt: '2024-04-05', views: 1892 },
  { id: 6, title: 'Structural Damage Assessment', category: 'structural', author: 'Pooja Kulkarni', status: 'pending', createdAt: '2024-04-12', views: 723 },
  { id: 7, title: 'General Maintenance Tips', category: 'general', author: 'Siddharth Joshi', status: 'approved', createdAt: '2024-02-28', views: 3456 },
  { id: 8, title: 'Water Heater Repair', category: 'plumbing', author: 'Sneha Patil', status: 'approved', createdAt: '2024-05-01', views: 987 },
];

const categoryColors = {
  plumbing: 'bg-blue-500/20 text-blue-400 border-blue-500/30',
  electrical: 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30',
  hvac: 'bg-cyan-500/20 text-cyan-400 border-cyan-500/30',
  safety: 'bg-red-500/20 text-red-400 border-red-500/30',
  appliance: 'bg-purple-500/20 text-purple-400 border-purple-500/30',
  structural: 'bg-orange-500/20 text-orange-400 border-orange-500/30',
  general: 'bg-gray-500/20 text-gray-400 border-gray-500/30',
};

const statusColors = {
  approved: 'bg-green-500/20 text-green-400 border-green-500/30',
  pending: 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30',
  rejected: 'bg-red-500/20 text-red-400 border-red-500/30',
};

const KnowledgeBaseControl = ({ userRole, setIsLoggedIn }) => {
  const [articles, setArticles] = useState(initialArticles);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [showViewModal, setShowViewModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [selectedArticle, setSelectedArticle] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5;

  // Filter articles based on search and filters
  const filteredArticles = articles.filter(article => {
    const matchesSearch = article.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          article.author.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = statusFilter === 'all' || article.status === statusFilter;
    const matchesCategory = categoryFilter === 'all' || article.category === categoryFilter;
    return matchesSearch && matchesStatus && matchesCategory;
  });

  // Pagination
  const totalPages = Math.ceil(filteredArticles.length / itemsPerPage);
  const paginatedArticles = filteredArticles.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  // Statistics
  const stats = [
    { label: 'Total Articles', value: articles.length, icon: DocumentTextIcon, gradient: 'from-blue-500 to-cyan-500', change: '+12' },
    { label: 'Pending Approval', value: articles.filter(a => a.status === 'pending').length, icon: ClockIcon, gradient: 'from-yellow-500 to-orange-500', change: '+3' },
    { label: 'Categories', value: [...new Set(articles.map(a => a.category))].length, icon: TagIcon, gradient: 'from-purple-500 to-pink-500', change: '+2' },
    { label: 'Total Views', value: articles.reduce((acc, a) => acc + a.views, 0).toLocaleString(), icon: EyeIcon, gradient: 'from-green-500 to-teal-500', change: '+1.2K' },
  ];

  const handleApprove = (id) => {
    setArticles(articles.map(a => a.id === id ? { ...a, status: 'approved' } : a));
  };

  const handleReject = (id) => {
    setArticles(articles.map(a => a.id === id ? { ...a, status: 'rejected' } : a));
  };

  const handleDelete = (id) => {
    setArticles(articles.filter(a => a.id !== id));
  };

  const openViewModal = (article) => {
    setSelectedArticle(article);
    setShowViewModal(true);
  };

  const openEditModal = (article) => {
    setSelectedArticle({ ...article });
    setShowEditModal(true);
  };

  const handleSaveEdit = () => {
    setArticles(articles.map(a => a.id === selectedArticle.id ? selectedArticle : a));
    setShowEditModal(false);
    setSelectedArticle(null);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-black">
      <Navbar setIsLoggedIn={setIsLoggedIn} userRole={userRole} />
      
      <div className="flex">
        <div className="fixed left-0 top-16 h-[calc(100vh-4rem)] w-64">
          <Sidebar userRole={userRole} />
        </div>

        <div className="flex-1 ml-64 p-8 pt-24 space-y-6 animate-fade-in">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div>
              <h1 className="text-3xl font-bold text-white">Knowledge Base Control</h1>
              <p className="text-gray-400 mt-1">Manage and approve knowledge base articles</p>
            </div>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {stats.map((stat, index) => (
              <div
                key={stat.label}
                className="relative overflow-hidden rounded-xl bg-white/5 backdrop-blur-md border border-white/10 p-6 hover:border-white/20 transition-all duration-300 animate-fade-in transform hover:scale-105 hover:shadow-xl"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className={`absolute top-0 right-0 w-20 h-20 bg-gradient-to-br ${stat.gradient} opacity-20 rounded-full blur-2xl -translate-y-1/2 translate-x-1/2`} />
                <div className="flex flex-col space-y-2 relative z-10">
                  <div className="flex items-center justify-between">
                    <div className={`p-2 rounded-lg bg-gradient-to-br ${stat.gradient}`}>
                      <stat.icon className="h-5 w-5 text-white" />
                    </div>
                    <span className="text-sm text-green-400 font-semibold">{stat.change}</span>
                  </div>
                  <div>
                    <p className="text-3xl font-bold text-white">{stat.value}</p>
                    <p className="text-sm text-gray-400">{stat.label}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Management Cards */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="relative overflow-hidden rounded-xl bg-white/5 backdrop-blur-md border border-white/10 p-6 animate-fade-in">
              <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-green-500/20 to-teal-500/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
              <div className="flex items-center mb-4 relative z-10">
                <div className="p-3 rounded-xl bg-gradient-to-r from-green-500 to-teal-600">
                  <CheckCircleIcon className="h-6 w-6 text-white" />
                </div>
                <h3 className="text-xl font-semibold text-white ml-3">Approve Updates</h3>
              </div>
              <p className="text-gray-400 text-sm relative z-10">Review and approve updates to ensure accuracy.</p>
              <div className="mt-4 relative z-10">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-400">Pending</span>
                  <span className="text-yellow-400 font-semibold">{articles.filter(a => a.status === 'pending').length}</span>
                </div>
                <div className="mt-2 h-2 bg-white/10 rounded-full overflow-hidden">
                  <div className="h-full bg-gradient-to-r from-yellow-500 to-orange-500 rounded-full" style={{ width: `${(articles.filter(a => a.status === 'pending').length / articles.length) * 100}%` }} />
                </div>
              </div>
            </div>

            <div className="relative overflow-hidden rounded-xl bg-white/5 backdrop-blur-md border border-white/10 p-6 animate-fade-in">
              <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-red-500/20 to-pink-500/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
              <div className="flex items-center mb-4 relative z-10">
                <div className="p-3 rounded-xl bg-gradient-to-r from-red-500 to-pink-600">
                  <TrashIcon className="h-6 w-6 text-white" />
                </div>
                <h3 className="text-xl font-semibold text-white ml-3">Remove Outdated</h3>
              </div>
              <p className="text-gray-400 text-sm relative z-10">Identify and remove outdated solutions.</p>
              <div className="mt-4 relative z-10">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-400">Rejected</span>
                  <span className="text-red-400 font-semibold">{articles.filter(a => a.status === 'rejected').length}</span>
                </div>
                <div className="mt-2 h-2 bg-white/10 rounded-full overflow-hidden">
                  <div className="h-full bg-gradient-to-r from-red-500 to-pink-500 rounded-full" style={{ width: `${(articles.filter(a => a.status === 'rejected').length / articles.length) * 100}%` }} />
                </div>
              </div>
            </div>

            <div className="relative overflow-hidden rounded-xl bg-white/5 backdrop-blur-md border border-white/10 p-6 animate-fade-in">
              <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-blue-500/20 to-cyan-500/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
              <div className="flex items-center mb-4 relative z-10">
                <div className="p-3 rounded-xl bg-gradient-to-r from-blue-500 to-cyan-600">
                  <PencilSquareIcon className="h-6 w-6 text-white" />
                </div>
                <h3 className="text-xl font-semibold text-white ml-3">Maintain Accuracy</h3>
              </div>
              <p className="text-gray-400 text-sm relative z-10">Ensure knowledge base remains accurate.</p>
              <div className="mt-4 relative z-10">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-400">Approved</span>
                  <span className="text-green-400 font-semibold">{articles.filter(a => a.status === 'approved').length}</span>
                </div>
                <div className="mt-2 h-2 bg-white/10 rounded-full overflow-hidden">
                  <div className="h-full bg-gradient-to-r from-green-500 to-teal-500 rounded-full" style={{ width: `${(articles.filter(a => a.status === 'approved').length / articles.length) * 100}%` }} />
                </div>
              </div>
            </div>
          </div>

          {/* Articles Table */}
          <div className="relative overflow-hidden rounded-xl bg-white/5 backdrop-blur-md border border-white/10 animate-fade-in">
            <div className="p-6 border-b border-white/10">
              <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                <h3 className="text-xl font-semibold text-white flex items-center">
                  <DocumentTextIcon className="h-6 w-6 mr-2 text-blue-400" />
                  Knowledge Articles
                  <span className="ml-2 text-sm text-gray-400 font-normal">({filteredArticles.length})</span>
                </h3>
                <div className="flex flex-col sm:flex-row gap-3">
                  <div className="relative">
                    <MagnifyingGlassIcon className="h-5 w-5 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                    <input
                      type="text"
                      placeholder="Search articles..."
                      value={searchQuery}
                      onChange={(e) => { setSearchQuery(e.target.value); setCurrentPage(1); }}
                      className="pl-10 pr-4 py-2 bg-white/5 border border-white/10 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all"
                    />
                  </div>
                  <select
                    value={statusFilter}
                    onChange={(e) => { setStatusFilter(e.target.value); setCurrentPage(1); }}
                    className="px-4 py-2 bg-white/5 border border-white/10 rounded-lg text-white focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all appearance-none cursor-pointer"
                  >
                    <option value="all" className="bg-gray-800">All Status</option>
                    <option value="approved" className="bg-gray-800">Approved</option>
                    <option value="pending" className="bg-gray-800">Pending</option>
                    <option value="rejected" className="bg-gray-800">Rejected</option>
                  </select>
                  <select
                    value={categoryFilter}
                    onChange={(e) => { setCategoryFilter(e.target.value); setCurrentPage(1); }}
                    className="px-4 py-2 bg-white/5 border border-white/10 rounded-lg text-white focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all appearance-none cursor-pointer"
                  >
                    <option value="all" className="bg-gray-800">All Categories</option>
                    <option value="plumbing" className="bg-gray-800">Plumbing</option>
                    <option value="electrical" className="bg-gray-800">Electrical</option>
                    <option value="hvac" className="bg-gray-800">HVAC</option>
                    <option value="safety" className="bg-gray-800">Safety</option>
                    <option value="appliance" className="bg-gray-800">Appliance</option>
                    <option value="structural" className="bg-gray-800">Structural</option>
                    <option value="general" className="bg-gray-800">General</option>
                  </select>
                </div>
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-white/5">
                  <tr>
                    <th className="px-6 py-4 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">Title</th>
                    <th className="px-6 py-4 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">Category</th>
                    <th className="px-6 py-4 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">Author</th>
                    <th className="px-6 py-4 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">Status</th>
                    <th className="px-6 py-4 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">Views</th>
                    <th className="px-6 py-4 text-right text-xs font-medium text-gray-400 uppercase tracking-wider">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/10">
                  {paginatedArticles.map((article) => (
                    <tr key={article.id} className="hover:bg-white/5 transition-colors">
                      <td className="px-6 py-4">
                        <div className="text-sm font-medium text-white">{article.title}</div>
                        <div className="text-xs text-gray-500">{article.createdAt}</div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className={`px-3 py-1 rounded-full text-xs font-medium border ${categoryColors[article.category]}`}>
                          {article.category.charAt(0).toUpperCase() + article.category.slice(1)}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center">
                          <div className="h-8 w-8 rounded-full bg-gradient-to-r from-violet-500 to-pink-500 flex items-center justify-center">
                            <span className="text-white text-xs font-semibold">{article.author.split(' ').map(n => n[0]).join('')}</span>
                          </div>
                          <span className="ml-2 text-sm text-gray-300">{article.author}</span>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className={`px-3 py-1 rounded-full text-xs font-medium border ${statusColors[article.status]}`}>
                          {article.status.charAt(0).toUpperCase() + article.status.slice(1)}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-400">
                        {article.views.toLocaleString()}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                        <div className="flex items-center justify-end gap-2">
                          <button onClick={() => openViewModal(article)} className="p-2 rounded-lg bg-blue-500/20 text-blue-400 hover:bg-blue-500/30 transition-colors" title="View">
                            <EyeIcon className="h-4 w-4" />
                          </button>
                          <button onClick={() => openEditModal(article)} className="p-2 rounded-lg bg-green-500/20 text-green-400 hover:bg-green-500/30 transition-colors" title="Edit">
                            <PencilSquareIcon className="h-4 w-4" />
                          </button>
                          {article.status === 'pending' && (
                            <>
                              <button onClick={() => handleApprove(article.id)} className="p-2 rounded-lg bg-green-500/20 text-green-400 hover:bg-green-500/30 transition-colors" title="Approve">
                                <CheckIcon className="h-4 w-4" />
                              </button>
                              <button onClick={() => handleReject(article.id)} className="p-2 rounded-lg bg-red-500/20 text-red-400 hover:bg-red-500/30 transition-colors" title="Reject">
                                <XCircleIcon className="h-4 w-4" />
                              </button>
                            </>
                          )}
                          <button onClick={() => handleDelete(article.id)} className="p-2 rounded-lg bg-red-500/20 text-red-400 hover:bg-red-500/30 transition-colors" title="Delete">
                            <TrashIcon className="h-4 w-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {totalPages > 1 && (
              <div className="px-6 py-4 border-t border-white/10 flex items-center justify-between">
                <div className="text-sm text-gray-400">
                  Showing {((currentPage - 1) * itemsPerPage) + 1} to {Math.min(currentPage * itemsPerPage, filteredArticles.length)} of {filteredArticles.length} articles
                </div>
                <div className="flex gap-2">
                  <button onClick={() => setCurrentPage(p => Math.max(1, p - 1))} disabled={currentPage === 1} className="px-3 py-1 rounded-lg bg-white/5 text-white hover:bg-white/10 disabled:opacity-50 disabled:cursor-not-allowed transition-all">Previous</button>
                  {Array.from({ length: totalPages }, (_, i) => i + 1).map(page => (
                    <button key={page} onClick={() => setCurrentPage(page)} className={`px-3 py-1 rounded-lg transition-all ${currentPage === page ? 'bg-blue-500 text-white' : 'bg-white/5 text-white hover:bg-white/10'}`}>{page}</button>
                  ))}
                  <button onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))} disabled={currentPage === totalPages} className="px-3 py-1 rounded-lg bg-white/5 text-white hover:bg-white/10 disabled:opacity-50 disabled:cursor-not-allowed transition-all">Next</button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* View Modal */}
      {showViewModal && selectedArticle && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" onClick={() => setShowViewModal(false)} />
          <div className="relative bg-gray-800 rounded-2xl border border-white/10 p-6 w-full max-w-lg animate-fade-in shadow-2xl">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-semibold text-white">Article Details</h3>
              <button onClick={() => setShowViewModal(false)} className="p-2 rounded-lg hover:bg-white/10 transition-colors">
                <XMarkIcon className="h-5 w-5 text-gray-400" />
              </button>
            </div>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-400 mb-1">Title</label>
                <p className="text-white">{selectedArticle.title}</p>
              </div>
              <div className="flex gap-4">
                <div className="flex-1">
                  <label className="block text-sm font-medium text-gray-400 mb-1">Category</label>
                  <span className={`px-3 py-1 rounded-full text-xs font-medium border ${categoryColors[selectedArticle.category]}`}>
                    {selectedArticle.category}
                  </span>
                </div>
                <div className="flex-1">
                  <label className="block text-sm font-medium text-gray-400 mb-1">Status</label>
                  <span className={`px-3 py-1 rounded-full text-xs font-medium border ${statusColors[selectedArticle.status]}`}>
                    {selectedArticle.status}
                  </span>
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-400 mb-1">Author</label>
                <p className="text-white">{selectedArticle.author}</p>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-400 mb-1">Views</label>
                <p className="text-white">{selectedArticle.views.toLocaleString()}</p>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-400 mb-1">Created Date</label>
                <p className="text-white">{selectedArticle.createdAt}</p>
              </div>
            </div>
            <div className="mt-6 flex gap-3">
              <Button onClick={() => setShowViewModal(false)} className="flex-1 border border-white/20 text-white px-4 py-2 rounded-lg hover:bg-white/10 transition-all">Close</Button>
              <Button onClick={() => { setShowViewModal(false); openEditModal(selectedArticle); }} className="flex-1 bg-gradient-to-r from-blue-500 to-cyan-500 text-white font-semibold px-4 py-2 rounded-lg">Edit Article</Button>
            </div>
          </div>
        </div>
      )}

      {/* Edit Modal */}
      {showEditModal && selectedArticle && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" onClick={() => setShowEditModal(false)} />
          <div className="relative bg-gray-800 rounded-2xl border border-white/10 p-6 w-full max-w-lg animate-fade-in shadow-2xl">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-semibold text-white">Edit Article</h3>
              <button onClick={() => setShowEditModal(false)} className="p-2 rounded-lg hover:bg-white/10 transition-colors">
                <XMarkIcon className="h-5 w-5 text-gray-400" />
              </button>
            </div>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Title</label>
                <input type="text" value={selectedArticle.title} onChange={(e) => setSelectedArticle({ ...selectedArticle, title: e.target.value })} className="w-full px-4 py-2 bg-white/5 border border-white/10 rounded-lg text-white focus:outline-none focus:border-blue-500" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Category</label>
                <select value={selectedArticle.category} onChange={(e) => setSelectedArticle({ ...selectedArticle, category: e.target.value })} className="w-full px-4 py-2 bg-white/5 border border-white/10 rounded-lg text-white focus:outline-none focus:border-blue-500">
                  <option value="plumbing" className="bg-gray-800">Plumbing</option>
                  <option value="electrical" className="bg-gray-800">Electrical</option>
                  <option value="hvac" className="bg-gray-800">HVAC</option>
                  <option value="safety" className="bg-gray-800">Safety</option>
                  <option value="appliance" className="bg-gray-800">Appliance</option>
                  <option value="structural" className="bg-gray-800">Structural</option>
                  <option value="general" className="bg-gray-800">General</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Status</label>
                <select value={selectedArticle.status} onChange={(e) => setSelectedArticle({ ...selectedArticle, status: e.target.value })} className="w-full px-4 py-2 bg-white/5 border border-white/10 rounded-lg text-white focus:outline-none focus:border-blue-500">
                  <option value="approved" className="bg-gray-800">Approved</option>
                  <option value="pending" className="bg-gray-800">Pending</option>
                  <option value="rejected" className="bg-gray-800">Rejected</option>
                </select>
              </div>
            </div>
            <div className="flex gap-3 mt-6">
              <Button onClick={() => setShowEditModal(false)} className="flex-1 border border-white/20 text-white px-4 py-2 rounded-lg hover:bg-white/10 transition-all">Cancel</Button>
              <Button onClick={handleSaveEdit} className="flex-1 bg-gradient-to-r from-green-500 to-teal-500 text-white font-semibold px-4 py-2 rounded-lg">Save Changes</Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default KnowledgeBaseControl;
