import React, { useState } from 'react';
import {
  DocumentChartBarIcon,
  ChartPieIcon,
  ArrowDownTrayIcon,
  CalendarIcon,
} from '@heroicons/react/24/outline';

const ReportsInsights = () => {
  const [reportType, setReportType] = useState('summary');
  const [dateRange, setDateRange] = useState('month');
  const [selectedReport, setSelectedReport] = useState(null);

  const [reports] = useState([
    {
      id: 'RPT-001',
      name: 'Team Performance Summary',
      type: 'summary',
      description: 'Overall team performance metrics and trends',
      generated: '2025-02-16',
      period: 'February 2025',
      metrics: {
        avgCompletion: 92,
        avgQuality: 89,
        avgRating: 4.5,
        totalTasks: 123,
        onTimeDelivery: 94,
      },
    },
    {
      id: 'RPT-002',
      name: 'Knowledge Base Analysis',
      type: 'knowledge',
      description: 'Analysis of knowledge contributions and usage',
      generated: '2025-02-15',
      period: 'February 2025',
      metrics: {
        articlesAdded: 12,
        avgRating: 4.6,
        views: 1540,
        citations: 89,
        contributors: 8,
      },
    },
    {
      id: 'RPT-003',
      name: 'Solution Validation Report',
      type: 'validation',
      description: 'Solutions reviewed and validation status',
      generated: '2025-02-14',
      period: 'February 2025',
      metrics: {
        reviewed: 47,
        approved: 42,
        revisions: 3,
        rejected: 2,
        approval: 89,
      },
    },
    {
      id: 'RPT-004',
      name: 'Training Effectiveness Report',
      type: 'training',
      description: 'Effectiveness and impact of training programs',
      generated: '2025-02-13',
      period: 'February 2025',
      metrics: {
        assigned: 12,
        completed: 8,
        inProgress: 3,
        pending: 1,
        avgScore: 87,
      },
    },
    {
      id: 'RPT-005',
      name: 'Incident & Resolution Report',
      type: 'incidents',
      description: 'Tracking incidents, resolutions, and response times',
      generated: '2025-02-12',
      period: 'February 2025',
      metrics: {
        incidents: 23,
        resolved: 21,
        avgResolutionTime: '3.2 hours',
        severity: { critical: 2, high: 5, medium: 12, low: 4 },
      },
    },
    {
      id: 'RPT-006',
      name: 'Monthly Executive Summary',
      type: 'executive',
      description: 'Executive summary of all key metrics and insights',
      generated: '2025-02-16',
      period: 'February 2025',
      metrics: {
        kpi1: 94,
        kpi2: 89,
        kpi3: 87,
        sentiment: 'positive',
      },
    },
  ]);

  const [insights] = useState([
    {
      id: 1,
      title: 'Top Performer This Month',
      description: 'Amit Singh has completed 34 tasks with 92% quality score and 4.7 rating.',
      icon: '🏆',
      trend: 'positive',
    },
    {
      id: 2,
      title: 'Knowledge Base Growth',
      description: '12 new knowledge articles added this month, each with average 4.6 rating.',
      icon: '📚',
      trend: 'positive',
    },
    {
      id: 3,
      title: 'Training Completion Rate',
      description: '8 out of 12 assigned training modules completed (67%). Expected to reach 100% by Feb 28.',
      icon: '📈',
      trend: 'positive',
    },
    {
      id: 4,
      title: 'Solution Quality Improving',
      description: '42 solutions approved with only 3 requiring revision. Approval rate up 5% from last month.',
      icon: '✅',
      trend: 'positive',
    },
    {
      id: 5,
      title: 'Response Time Reduced',
      description: 'Average response time improved to 2.8 hours, down from 3.2 hours last month.',
      icon: '⚡',
      trend: 'positive',
    },
    {
      id: 6,
      title: 'Recommended Action',
      description: 'Rajesh Patel needs focus on complex troubleshooting. Consider advanced training assignment.',
      icon: '⚠️',
      trend: 'neutral',
    },
  ]);

  const filteredReports = reportType === 'all' 
    ? reports 
    : reports.filter((r) => r.type === reportType);

  const getReportIcon = (type) => {
    switch (type) {
      case 'summary':
        return '📊';
      case 'knowledge':
        return '📚';
      case 'validation':
        return '✅';
      case 'training':
        return '🎓';
      case 'incidents':
        return '🚨';
      case 'executive':
        return '📋';
      default:
        return '📄';
    }
  };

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
          <div className="w-10 h-10 rounded-lg bg-gradient-to-r from-purple-500 to-indigo-500 flex items-center justify-center shadow-lg shadow-purple-500/30">
            <DocumentChartBarIcon className="h-6 w-6 text-white" />
          </div>
          <h1 className="text-3xl font-bold text-white">Reports & Insights</h1>
        </div>
        <p className="text-gray-400">Generate and view detailed reports on team performance and insights</p>
      </div>

      {/* Filter Controls */}
      <div className="relative z-10 flex flex-col md:flex-row gap-4 mt-6">
        <div className="flex-1">
          <label className="block text-sm font-medium text-gray-300 mb-2">Report Type</label>
          <select
            value={reportType}
            onChange={(e) => setReportType(e.target.value)}
            className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none text-white placeholder-gray-500 backdrop-blur-sm"
          >
            <option value="all" className="bg-gray-800">All Reports</option>
            <option value="summary" className="bg-gray-800">Performance Summary</option>
            <option value="knowledge" className="bg-gray-800">Knowledge Base</option>
            <option value="validation" className="bg-gray-800">Solutions</option>
            <option value="training" className="bg-gray-800">Training</option>
            <option value="incidents" className="bg-gray-800">Incidents</option>
            <option value="executive" className="bg-gray-800">Executive Summary</option>
          </select>
        </div>

        <div className="flex-1">
          <label className="block text-sm font-medium text-gray-300 mb-2">Date Range</label>
          <select
            value={dateRange}
            onChange={(e) => setDateRange(e.target.value)}
            className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none text-white placeholder-gray-500 backdrop-blur-sm"
          >
            <option value="week" className="bg-gray-800">This Week</option>
            <option value="month" className="bg-gray-800">This Month</option>
            <option value="quarter" className="bg-gray-800">This Quarter</option>
            <option value="year" className="bg-gray-800">This Year</option>
          </select>
        </div>
      </div>

      {/* Key Insights */}
      <div className="relative z-10 mt-8">
        <h2 className="text-xl font-bold text-white mb-4">Key Insights & Recommendations</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {insights.map((insight) => (
            <div
              key={insight.id}
              className={`bg-white/5 backdrop-blur-md border rounded-xl p-4 ${
                insight.trend === 'positive' 
                  ? 'border-l-4 border-green-500' 
                  : 'border-l-4 border-yellow-500'
              } border-white/10`}
            >
              <div className="flex items-start gap-3">
                <span className="text-2xl">{insight.icon}</span>
                <div className="flex-1">
                  <h3 className="font-semibold text-white mb-1">{insight.title}</h3>
                  <p className="text-sm text-gray-400">{insight.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Reports List */}
      <div className="relative z-10 mt-8">
        <h2 className="text-xl font-bold text-white mb-4">Available Reports</h2>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Reports */}
          <div className="lg:col-span-2 space-y-4">
            {filteredReports.map((report) => (
              <div
                key={report.id}
                className="bg-white/5 backdrop-blur-md border border-white/10 rounded-xl p-4 cursor-pointer hover:shadow-lg hover:shadow-purple-500/20 transition-all hover:border-purple-500/50"
                onClick={() => setSelectedReport(report)}
              >
                <div className="flex items-start gap-4">
                  <div className="text-4xl">{getReportIcon(report.type)}</div>
                  <div className="flex-1">
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <h3 className="font-semibold text-white text-lg">{report.name}</h3>
                        <p className="text-gray-400 text-sm mt-1">{report.description}</p>
                      </div>
                      <button className="mt-1 p-2 hover:bg-white/10 rounded-lg transition-colors">
                        <ArrowDownTrayIcon className="h-5 w-5 text-gray-400" />
                      </button>
                    </div>
                    <div className="flex items-center gap-4 text-xs text-gray-500 mt-3 pt-3 border-t border-white/10">
                      <span className="flex items-center gap-1">
                        <CalendarIcon className="h-4 w-4" /> {report.period}
                      </span>
                      <span>Generated: {report.generated}</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Report Preview Panel */}
          {selectedReport && (
            <div className="h-fit sticky top-6 bg-white/5 backdrop-blur-md border-2 border-purple-500/50 rounded-xl overflow-hidden">
              <div className="bg-gradient-to-r from-purple-500/20 to-indigo-500/20 border-b border-white/10 px-6 py-4">
                <div className="flex items-center justify-between">
                  <h2 className="text-lg font-semibold text-white">Report Preview</h2>
                  <button
                    onClick={() => setSelectedReport(null)}
                    className="text-gray-400 hover:text-white"
                  >
                    ✕
                  </button>
                </div>
              </div>
              <div className="p-6 space-y-4">
                <div>
                  <p className="text-sm text-gray-400 mb-1">Report Type</p>
                  <p className="font-semibold text-white">{selectedReport.name}</p>
                </div>

                <div>
                  <p className="text-sm text-gray-400 mb-1">Period</p>
                  <p className="font-semibold text-white">{selectedReport.period}</p>
                </div>

                <div className="bg-white/5 rounded-lg p-4 border border-white/10 space-y-3">
                  <p className="text-sm font-semibold text-white">Key Metrics</p>
                  {Object.entries(selectedReport.metrics).map(([key, value]) => (
                    <div
                      key={key}
                      className="flex justify-between items-center text-sm"
                    >
                      <span className="text-gray-400 capitalize">{key.replace(/([A-Z])/g, ' $1').trim()}:</span>
                      <span className="font-semibold text-white">
                        {typeof value === 'object' ? JSON.stringify(value) : value}
                      </span>
                    </div>
                  ))}
                </div>

                <button className="w-full py-3 px-4 rounded-lg bg-gradient-to-r from-purple-600 to-indigo-600 text-white font-medium hover:from-purple-700 hover:to-indigo-700 transition-all shadow-lg shadow-purple-500/30">
                  View Full Report
                </button>

                <button className="w-full py-3 px-4 rounded-lg border border-white/20 text-white font-medium hover:bg-white/10 transition-colors flex items-center justify-center gap-2">
                  <ArrowDownTrayIcon className="h-4 w-4" /> Download PDF
                </button>
              </div>
            </div>
          )}

          {!selectedReport && (
            <div className="h-fit sticky top-6 bg-white/5 backdrop-blur-md border border-white/10 rounded-xl">
              <div className="p-12 text-center">
                <ChartPieIcon className="h-12 w-12 text-gray-600 mx-auto mb-3" />
                <p className="text-gray-400">Click on a report to view details</p>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Quick Stats */}
      <div className="relative z-10 mt-8 bg-gradient-to-r from-purple-500/10 to-indigo-500/10 border border-purple-500/20 rounded-xl">
        <div className="p-6">
          <h2 className="text-lg font-semibold text-white mb-4">Monthly Performance Summary</h2>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
            <div className="text-center">
              <div className="text-3xl font-bold bg-gradient-to-r from-purple-400 to-indigo-400 bg-clip-text text-transparent">94%</div>
              <div className="text-sm text-gray-400 mt-1">Task Completion</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">89%</div>
              <div className="text-sm text-gray-400 mt-1">Quality Score</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold bg-gradient-to-r from-green-400 to-emerald-400 bg-clip-text text-transparent">4.5</div>
              <div className="text-sm text-gray-400 mt-1">Avg Rating</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold bg-gradient-to-r from-orange-400 to-amber-400 bg-clip-text text-transparent">123</div>
              <div className="text-sm text-gray-400 mt-1">Tasks Done</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold bg-gradient-to-r from-pink-400 to-rose-400 bg-clip-text text-transparent">12</div>
              <div className="text-sm text-gray-400 mt-1">Articles Added</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ReportsInsights;
