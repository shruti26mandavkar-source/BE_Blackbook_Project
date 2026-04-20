import React, { useState, useEffect, useCallback } from 'react';
import { useTranslation } from 'react-i18next';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ArcElement,
} from 'chart.js';
import { Line, Bar, Doughnut } from 'react-chartjs-2';

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, BarElement, Title, Tooltip, Legend, ArcElement);

const Analytics = () => {
  const { t } = useTranslation();
  const [analytics, setAnalytics] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [timeRange, setTimeRange] = useState('monthly');

  const mockAnalyticsData = {
    monthlyPerformance: {
      labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
      datasets: [
        {
          label: 'Issues Resolved',
          data: [65, 78, 66, 74, 85, 94],
          borderColor: 'rgb(59, 130, 246)',
          backgroundColor: 'rgba(59, 130, 246, 0.1)',
          tension: 0.4,
        },
        {
          label: 'Training Completed',
          data: [45, 52, 68, 74, 62, 70],
          borderColor: 'rgb(16, 185, 129)',
          backgroundColor: 'rgba(16, 185, 129, 0.1)',
          tension: 0.4,
        },
      ],
    },
    issueDistribution: {
      labels: ['Electrical', 'Mechanical', 'Telecom', 'HVAC', 'Plumbing'],
      datasets: [
        {
          label: 'Issues by Category',
          data: [35, 28, 20, 12, 5],
          backgroundColor: [
            'rgba(99, 102, 241, 0.8)',
            'rgba(16, 185, 129, 0.8)',
            'rgba(245, 158, 11, 0.8)',
            'rgba(239, 68, 68, 0.8)',
            'rgba(139, 92, 246, 0.8)',
          ],
        },
      ],
    },
    technicianPerformance: [
      { name: 'Rahul Sharma', resolved: 45, efficiency: '92%', rating: 4.8 },
      { name: 'Priya Patel', resolved: 38, efficiency: '88%', rating: 4.6 },
      { name: 'Amit Kumar', resolved: 42, efficiency: '90%', rating: 4.7 },
      { name: 'Neha Singh', resolved: 35, efficiency: '85%', rating: 4.5 },
    ],
    kpis: {
      avgResolutionTime: '2.5 hours',
      firstTimeFixRate: '78%',
      customerSatisfaction: '94%',
      knowledgeBaseUsage: '156 searches/day',
    },
  };

  const loadAnalytics = useCallback(async () => {
    setIsLoading(true);
    try {
      // 1. IMPROVED TOKEN RETRIEVAL: Checks both standard token key and userSession object
      const storedSession = localStorage.getItem('userSession');
      const token = localStorage.getItem('token') || (storedSession ? JSON.parse(storedSession).token : null);

      const response = await fetch(`http://localhost:5001/api/analytics/dashboard?period=${timeRange}`, {
        headers: {
          'Content-Type': 'application/json',
          ...(token && { Authorization: `Bearer ${token}` }),
        },
      });

      if (response.ok) {
        const apiData = await response.json();
        const stats = apiData.data;

        setAnalytics({
          monthlyPerformance: {
            labels: ['Total Users', 'Active Users', 'Knowledge Cases', 'Training'],
            datasets: [
              {
                label: 'System Growth',
                data: [
                  stats.overview.totalUsers || 0, 
                  stats.overview.activeUsers || 0, 
                  stats.overview.totalKnowledgeCases || 0, 
                  stats.overview.totalTrainingScenarios || 0
                ],
                backgroundColor: 'rgba(59, 130, 246, 0.8)',
                borderColor: 'rgb(59, 130, 246)',
                borderWidth: 1,
              },
            ],
          },
          issueDistribution: {
            labels: stats.knowledgeCases.byCategory?.map(cat => cat._id) || ['General'],
            datasets: [{
              label: 'Cases by Category',
              data: stats.knowledgeCases.byCategory?.map(cat => cat.count) || [0],
              backgroundColor: ['rgba(99, 102, 241, 0.8)', 'rgba(16, 185, 129, 0.8)', 'rgba(245, 158, 11, 0.8)', 'rgba(239, 68, 68, 0.8)'],
            }],
          },
          technicianPerformance: stats.userPerformance || mockAnalyticsData.technicianPerformance,
          kpis: {
            trainingSuccess: `${stats.training.successRate?.toFixed(1) || 0}% Success`,
            activeEngagement: `${stats.overview.activeUserPercentage?.toFixed(1) || 0}% Active`,
            avgScore: `${stats.training.averageScore?.toFixed(1) || 0}/100 Score`,
            librarySize: `${stats.overview.totalKnowledgeCases || 0} Cases`,
          },
        });
      } else {
        throw new Error('Unauthorized or Server Error');
      }
    } catch (apiError) {
      console.warn('Using fallback data:', apiError.message);
      // Fallback logic
      const data = { ...mockAnalyticsData };
      if (timeRange === 'weekly') {
        data.monthlyPerformance.labels = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
        data.monthlyPerformance.datasets[0].data = [12, 19, 15, 17, 14, 16];
      }
      setAnalytics(data);
    } finally {
      setIsLoading(false); // Ensure loading stops regardless of result
    }
  }, [timeRange]);

  useEffect(() => {
    loadAnalytics();
  }, [loadAnalytics]);

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: { legend: { position: 'top' } },
    scales: {
      y: { beginAtZero: true, grid: { color: 'rgba(0, 0, 0, 0.05)' } },
      x: { grid: { display: false } }
    },
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gray-50">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600 font-medium">Analyzing Field Data...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 p-4 md:p-8">
      <div className="max-w-7xl mx-auto space-y-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">{t('analyticsDashboard')}</h1>
            <p className="text-gray-500">{t('performanceInsights.fieldwisdomOperations')}</p>
          </div>
          <select
            value={timeRange}
            onChange={(e) => setTimeRange(e.target.value)}
            className="bg-white border border-gray-300 rounded-lg px-4 py-2 shadow-sm focus:ring-2 focus:ring-blue-500 outline-none"
          >
            <option value="weekly">Last 7 Days</option>
            <option value="monthly">Last 30 Days</option>
            <option value="quarterly">Last Quarter</option>
          </select>
        </div>

        {/* KPI Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {Object.entries(analytics?.kpis || {}).map(([key, value]) => (
            <div key={key} className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
              <dt className="text-sm font-semibold text-gray-400 uppercase tracking-wider">
                {key.replace(/([A-Z])/g, ' $1').trim()}
              </dt>
              <dd className="mt-2 text-2xl font-bold text-gray-900">{value}</dd>
            </div>
          ))}
        </div>

        {/* Charts Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
            <h3 className="text-lg font-bold text-gray-800 mb-6">Activity Overview</h3>
            <div className="h-72">
              <Line data={analytics.monthlyPerformance} options={chartOptions} />
            </div>
          </div>

          <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
            <h3 className="text-lg font-bold text-gray-800 mb-6">Case Distribution</h3>
            <div className="h-72">
              <Bar data={analytics.issueDistribution} options={chartOptions} />
            </div>
          </div>
        </div>

        {/* Technician Leaderboard */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="px-6 py-5 border-b border-gray-50 bg-gray-50/50">
            <h3 className="text-lg font-bold text-gray-800">Field Technician Performance</h3>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="text-gray-400 text-sm uppercase">
                  <th className="px-6 py-4 font-semibold">Technician</th>
                  <th className="px-6 py-4 font-semibold">Resolved</th>
                  <th className="px-6 py-4 font-semibold">Efficiency</th>
                  <th className="px-6 py-4 font-semibold">Rating</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {analytics.technicianPerformance.map((tech, idx) => (
                  <tr key={idx} className="hover:bg-blue-50/30 transition-colors">
                    <td className="px-6 py-4 font-medium text-gray-900">{tech.name}</td>
                    <td className="px-6 py-4 text-gray-600">{tech.resolved}</td>
                    <td className="px-6 py-4">
                      <span className="px-3 py-1 rounded-full text-xs font-bold bg-green-100 text-green-700">
                        {tech.efficiency}
                      </span>
                    </td>
                    <td className="px-6 py-4 font-bold text-blue-600">⭐ {tech.rating}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Analytics;