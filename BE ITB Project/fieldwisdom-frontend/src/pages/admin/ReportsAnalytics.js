import React, { useState } from 'react';
import {
  ChartPieIcon,
  DocumentChartBarIcon,
  ArrowTrendingUpIcon as TrendingUpIcon,
  MagnifyingGlassIcon,
  ArrowDownTrayIcon,
  CalendarIcon,
  UserGroupIcon,
  ClipboardDocumentListIcon,
  CheckCircleIcon,
  ClockIcon,
  ExclamationTriangleIcon,
  FireIcon,
} from '@heroicons/react/24/outline';
import { Card, CardHeader, CardContent } from '../../components/ui/Card';
import Button from '../../components/ui/Button';
import Sidebar from '../../components/Sidebar';
import Navbar from '../../components/Navbar';

// Mock data for reports
const initialReports = [
  { id: 1, title: 'Monthly Performance Report', type: 'performance', date: '2024-05-01', status: 'completed', author: 'Manas' },
  { id: 2, title: 'Service Efficiency Analysis', type: 'efficiency', date: '2024-04-28', status: 'completed', author: 'Admin' },
  { id: 3, title: 'User Activity Summary', type: 'users', date: '2024-04-25', status: 'completed', author: 'Ankita' },
  { id: 4, title: 'Q1 Performance Review', type: 'performance', date: '2024-04-20', status: 'completed', author: 'Admin' },
  { id: 5, title: 'Technician Productivity', type: 'productivity', date: '2024-04-15', status: 'pending', author: 'Sanket' },
  { id: 6, title: 'Service Request Analysis', type: 'efficiency', date: '2024-04-10', status: 'completed', author: 'Aniket' },
];

const typeColors = {
  performance: 'bg-blue-500/20 text-blue-400 border-blue-500/30',
  efficiency: 'bg-green-500/20 text-green-400 border-green-500/30',
  users: 'bg-purple-500/20 text-purple-400 border-purple-500/30',
  productivity: 'bg-orange-500/20 text-orange-400 border-orange-500/30',
};

const statusColors = {
  completed: 'bg-green-500/20 text-green-400 border-green-500/30',
  pending: 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30',
  processing: 'bg-blue-500/20 text-blue-400 border-blue-500/30',
};

const ReportsAnalytics = ({ userRole, setIsLoggedIn }) => {
  const [reports] = useState(initialReports);
  const [searchQuery, setSearchQuery] = useState('');
  const [typeFilter, setTypeFilter] = useState('all');
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5;

  const filteredReports = reports.filter(report => {
    const matchesSearch = report.title.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesType = typeFilter === 'all' || report.type === typeFilter;
    return matchesSearch && matchesType;
  });

  const totalPages = Math.ceil(filteredReports.length / itemsPerPage);
  const paginatedReports = filteredReports.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  // Statistics
  const stats = [
    { label: 'Total Reports', value: reports.length, icon: DocumentChartBarIcon, gradient: 'from-blue-500 to-cyan-500', change: '+5' },
    { label: 'Completed', value: reports.filter(r => r.status === 'completed').length, icon: CheckCircleIcon, gradient: 'from-green-500 to-teal-500', change: '+3' },
    { label: 'Pending', value: reports.filter(r => r.status === 'pending').length, icon: ClockIcon, gradient: 'from-yellow-500 to-orange-500', change: '+2' },
    { label: 'This Month', value: 12, icon: CalendarIcon, gradient: 'from-purple-500 to-pink-500', change: '+8' },
  ];

  // KPI Data
  const kpis = [
    { label: 'Average Resolution Time', value: '2.4 hrs', change: '-15%', trend: 'down', target: '2 hrs' },
    { label: 'First Contact Resolution', value: '78%', change: '+5%', trend: 'up', target: '80%' },
    { label: 'Customer Satisfaction', value: '4.2/5', change: '+0.3', trend: 'up', target: '4.5/5' },
    { label: 'Service Completion Rate', value: '94%', change: '+2%', trend: 'up', target: '95%' },
  ];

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
              <h1 className="text-3xl font-bold text-white">Reports & Analytics</h1>
              <p className="text-gray-400 mt-1">View and analyze performance reports and KPIs</p>
            </div>
            <div className="flex gap-2">
              <Button className="bg-gradient-to-r from-blue-500 to-cyan-500 text-white font-semibold px-4 py-2 rounded-lg hover:shadow-lg hover:shadow-cyan-500/30 transition-all flex items-center gap-2">
                <ArrowDownTrayIcon className="h-5 w-5" />
                Export
              </Button>
            </div>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {stats.map((stat, index) => (
              <div key={stat.label} className="relative overflow-hidden rounded-xl bg-white/5 backdrop-blur-md border border-white/10 p-6 hover:border-white/20 transition-all duration-300 animate-fade-in transform hover:scale-105 hover:shadow-xl" style={{ animationDelay: `${index * 0.1}s` }}>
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
              <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-blue-500/20 to-cyan-500/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
              <div className="flex items-center mb-4 relative z-10">
                <div className="p-3 rounded-xl bg-gradient-to-r from-blue-500 to-cyan-600">
                  <ChartPieIcon className="h-6 w-6 text-white" />
                </div>
                <h3 className="text-xl font-semibold text-white ml-3">Performance Metrics</h3>
              </div>
              <p className="text-gray-400 text-sm relative z-10">Analyze performance metrics and identify trends to improve efficiency.</p>
              <div className="mt-4 space-y-2 relative z-10">
                <div className="flex justify-between items-center p-2 rounded-lg bg-white/5">
                  <span className="text-xs text-gray-400">Resolution Rate</span>
                  <span className="text-sm font-bold text-green-400">94%</span>
                </div>
                <div className="flex justify-between items-center p-2 rounded-lg bg-white/5">
                  <span className="text-xs text-gray-400">Avg Response</span>
                  <span className="text-sm font-bold text-blue-400">2.4 hrs</span>
                </div>
              </div>
            </div>

            <div className="relative overflow-hidden rounded-xl bg-white/5 backdrop-blur-md border border-white/10 p-6 animate-fade-in">
              <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-green-500/20 to-teal-500/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
              <div className="flex items-center mb-4 relative z-10">
                <div className="p-3 rounded-xl bg-gradient-to-r from-green-500 to-teal-600">
                  <DocumentChartBarIcon className="h-6 w-6 text-white" />
                </div>
                <h3 className="text-xl font-semibold text-white ml-3">Service Efficiency</h3>
              </div>
              <p className="text-gray-400 text-sm relative z-10">Gain insights into service efficiency and identify areas for improvement.</p>
              <div className="mt-4 relative z-10">
                <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                  <div className="h-full bg-gradient-to-r from-green-500 to-teal-500 rounded-full" style={{ width: '78%' }} />
                </div>
                <div className="flex justify-between text-xs text-gray-500 mt-1">
                  <span>Current: 78%</span>
                  <span>Target: 85%</span>
                </div>
              </div>
            </div>

            <div className="relative overflow-hidden rounded-xl bg-white/5 backdrop-blur-md border border-white/10 p-6 animate-fade-in">
              <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-purple-500/20 to-pink-500/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
              <div className="flex items-center mb-4 relative z-10">
                <div className="p-3 rounded-xl bg-gradient-to-r from-purple-500 to-pink-600">
                  <TrendingUpIcon className="h-6 w-6 text-white" />
                </div>
                <h3 className="text-xl font-semibold text-white ml-3">Key Performance Indicators</h3>
              </div>
              <p className="text-gray-400 text-sm relative z-10">Track key performance indicators to ensure optimal system performance.</p>
              <div className="mt-4 grid grid-cols-2 gap-2 relative z-10">
                {kpis.slice(0, 2).map(kpi => (
                  <div key={kpi.label} className="p-2 rounded-lg bg-white/5">
                    <div className="text-xs text-gray-400 truncate">{kpi.label}</div>
                    <div className="text-sm font-bold text-white">{kpi.value}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Reports Table */}
          <div className="relative overflow-hidden rounded-xl bg-white/5 backdrop-blur-md border border-white/10 animate-fade-in">
            <div className="p-6 border-b border-white/10">
              <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                <h3 className="text-xl font-semibold text-white flex items-center">
                  <ClipboardDocumentListIcon className="h-6 w-6 mr-2 text-blue-400" />
                  All Reports
                  <span className="ml-2 text-sm text-gray-400 font-normal">({filteredReports.length})</span>
                </h3>
                <div className="flex flex-col sm:flex-row gap-3">
                  <div className="relative">
                    <MagnifyingGlassIcon className="h-5 w-5 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                    <input
                      type="text"
                      placeholder="Search reports..."
                      value={searchQuery}
                      onChange={(e) => { setSearchQuery(e.target.value); setCurrentPage(1); }}
                      className="pl-10 pr-4 py-2 bg-white/5 border border-white/10 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all"
                    />
                  </div>
                  <select
                    value={typeFilter}
                    onChange={(e) => { setTypeFilter(e.target.value); setCurrentPage(1); }}
                    className="px-4 py-2 bg-white/5 border border-white/10 rounded-lg text-white focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all appearance-none cursor-pointer"
                  >
                    <option value="all" className="bg-gray-800">All Types</option>
                    <option value="performance" className="bg-gray-800">Performance</option>
                    <option value="efficiency" className="bg-gray-800">Efficiency</option>
                    <option value="users" className="bg-gray-800">Users</option>
                    <option value="productivity" className="bg-gray-800">Productivity</option>
                  </select>
                </div>
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-white/5">
                  <tr>
                    <th className="px-6 py-4 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">Report Title</th>
                    <th className="px-6 py-4 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">Type</th>
                    <th className="px-6 py-4 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">Author</th>
                    <th className="px-6 py-4 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">Date</th>
                    <th className="px-6 py-4 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">Status</th>
                    <th className="px-6 py-4 text-right text-xs font-medium text-gray-400 uppercase tracking-wider">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/10">
                  {paginatedReports.map((report) => (
                    <tr key={report.id} className="hover:bg-white/5 transition-colors">
                      <td className="px-6 py-4">
                        <div className="text-sm font-medium text-white">{report.title}</div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className={`px-3 py-1 rounded-full text-xs font-medium border ${typeColors[report.type]}`}>
                          {report.type.charAt(0).toUpperCase() + report.type.slice(1)}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center">
                          <div className="h-8 w-8 rounded-full bg-gradient-to-r from-violet-500 to-pink-500 flex items-center justify-center">
                            <span className="text-white text-xs font-semibold">{report.author.split(' ').map(n => n[0]).join('')}</span>
                          </div>
                          <span className="ml-2 text-sm text-gray-300">{report.author}</span>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-400">
                        {report.date}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className={`px-3 py-1 rounded-full text-xs font-medium border ${statusColors[report.status]}`}>
                          {report.status.charAt(0).toUpperCase() + report.status.slice(1)}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                        <div className="flex items-center justify-end gap-2">
                          <button className="p-2 rounded-lg bg-blue-500/20 text-blue-400 hover:bg-blue-500/30 transition-colors" title="View">
                            <ArrowDownTrayIcon className="h-4 w-4" />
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
                  Showing {((currentPage - 1) * itemsPerPage) + 1} to {Math.min(currentPage * itemsPerPage, filteredReports.length)} of {filteredReports.length} reports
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
    </div>
  );
};

export default ReportsAnalytics;
