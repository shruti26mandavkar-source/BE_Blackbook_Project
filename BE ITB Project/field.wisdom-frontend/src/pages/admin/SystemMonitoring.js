import React, { useState, useEffect } from 'react';
import {
  ChartBarIcon,
  UserGroupIcon,
  ClockIcon,
  CpuChipIcon,
  CircleStackIcon,
  WifiIcon,
  ExclamationTriangleIcon,
  ArrowTrendingUpIcon,
  ArrowTrendingDownIcon,
  ServerStackIcon,
  BoltIcon,
  SignalIcon,
  CheckCircleIcon,
} from '@heroicons/react/24/outline';
import { Card, CardHeader, CardContent } from '../../components/ui/Card';
import Button from '../../components/ui/Button';
import Sidebar from '../../components/Sidebar';
import Navbar from '../../components/Navbar';

const SystemMonitoring = ({ userRole, setIsLoggedIn }) => {
  const [metrics, setMetrics] = useState({
    cpu: 45,
    memory: 62,
    disk: 38,
    network: 78,
  });
  
  const [alerts, setAlerts] = useState([
    { id: 1, type: 'warning', message: 'High memory usage detected on server #3', time: '2 min ago' },
    { id: 2, type: 'info', message: 'New user registration spike detected', time: '15 min ago' },
    { id: 3, type: 'success', message: 'Backup completed successfully', time: '1 hour ago' },
    { id: 4, type: 'error', message: 'API response time exceeding threshold', time: '2 hours ago' },
  ]);

  const [activeUsers, setActiveUsers] = useState(1247);
  const [serviceRequests, setServiceRequests] = useState(342);
  const [resolvedToday, setResolvedToday] = useState(89);

  useEffect(() => {
    const interval = setInterval(() => {
      setMetrics({
        cpu: Math.floor(Math.random() * 30) + 30,
        memory: Math.floor(Math.random() * 20) + 50,
        disk: Math.floor(Math.random() * 10) + 35,
        network: Math.floor(Math.random() * 30) + 60,
      });
      setActiveUsers(prev => prev + Math.floor(Math.random() * 10) - 5);
      setServiceRequests(prev => prev + Math.floor(Math.random() * 5));
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const getMetricColor = (value) => {
    if (value < 50) return 'from-green-500 to-teal-500';
    if (value < 75) return 'from-yellow-500 to-orange-500';
    return 'from-red-500 to-pink-500';
  };

  const getMetricStatus = (value) => {
    if (value < 50) return 'text-green-400';
    if (value < 75) return 'text-yellow-400';
    return 'text-red-400';
  };

  const alertColors = {
    warning: 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30',
    error: 'bg-red-500/20 text-red-400 border-red-500/30',
    success: 'bg-green-500/20 text-green-400 border-green-500/30',
    info: 'bg-blue-500/20 text-blue-400 border-blue-500/30',
  };

  const stats = [
    { label: 'Active Users', value: activeUsers, icon: UserGroupIcon, gradient: 'from-violet-500 to-pink-500', change: '+12%', trend: 'up' },
    { label: 'Service Requests', value: serviceRequests, icon: ChartBarIcon, gradient: 'from-blue-500 to-cyan-500', change: '+8%', trend: 'up' },
    { label: 'Resolved Today', value: resolvedToday, icon: CheckCircleIcon, gradient: 'from-green-500 to-teal-500', change: '+15%', trend: 'up' },
    { label: 'Avg Response Time', value: '1.2s', icon: ClockIcon, gradient: 'from-orange-500 to-amber-500', change: '-5%', trend: 'down' },
  ];

  const systems = [
    { name: 'API Server', status: 'online', uptime: '99.9%', lastCheck: 'Just now' },
    { name: 'Database', status: 'online', uptime: '99.8%', lastCheck: 'Just now' },
    { name: 'ML Service', status: 'online', uptime: '98.5%', lastCheck: '1 min ago' },
    { name: 'Cache Server', status: 'warning', uptime: '97.2%', lastCheck: '2 min ago' },
    { name: 'Search Engine', status: 'online', uptime: '99.9%', lastCheck: 'Just now' },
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
              <h1 className="text-3xl font-bold text-white">System Monitoring & Performance</h1>
              <p className="text-gray-400 mt-1">Real-time system metrics and health monitoring</p>
            </div>
            <div className="flex items-center gap-2">
              <span className="px-3 py-1 rounded-full bg-green-500/20 text-green-400 text-sm flex items-center gap-1">
                <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse"></span>
                Live
              </span>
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
                    <span className={`text-sm font-semibold ${stat.trend === 'up' ? 'text-green-400' : 'text-red-400'}`}>{stat.change}</span>
                  </div>
                  <div>
                    <p className="text-3xl font-bold text-white">{stat.value}</p>
                    <p className="text-sm text-gray-400">{stat.label}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* System Health Cards */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="relative overflow-hidden rounded-xl bg-white/5 backdrop-blur-md border border-white/10 p-6 animate-fade-in">
              <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-blue-500/20 to-cyan-500/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
              <div className="flex items-center mb-4 relative z-10">
                <div className="p-3 rounded-xl bg-gradient-to-r from-blue-500 to-cyan-600">
                  <UserGroupIcon className="h-6 w-6 text-white" />
                </div>
                <h3 className="text-xl font-semibold text-white ml-3">Active Users & Requests</h3>
              </div>
              <p className="text-gray-400 text-sm relative z-10">Monitor active users and track ongoing service requests in real-time.</p>
              <div className="mt-4 space-y-3 relative z-10">
                <div className="flex justify-between items-center p-3 rounded-lg bg-white/5">
                  <span className="text-sm text-gray-300">Active Now</span>
                  <span className="text-xl font-bold text-violet-400">{activeUsers}</span>
                </div>
                <div className="flex justify-between items-center p-3 rounded-lg bg-white/5">
                  <span className="text-sm text-gray-300">In Queue</span>
                  <span className="text-xl font-bold text-blue-400">{serviceRequests}</span>
                </div>
              </div>
            </div>

            <div className="relative overflow-hidden rounded-xl bg-white/5 backdrop-blur-md border border-white/10 p-6 animate-fade-in">
              <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-green-500/20 to-teal-500/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
              <div className="flex items-center mb-4 relative z-10">
                <div className="p-3 rounded-xl bg-gradient-to-r from-green-500 to-teal-600">
                  <ChartBarIcon className="h-6 w-6 text-white" />
                </div>
                <h3 className="text-xl font-semibold text-white ml-3">Resolution Rate</h3>
              </div>
              <p className="text-gray-400 text-sm relative z-10">Analyze resolution rates and evaluate system performance.</p>
              <div className="mt-4 relative z-10">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-gray-400 text-sm">Success Rate</span>
                  <span className="text-green-400 font-bold">94.2%</span>
                </div>
                <div className="h-3 bg-white/10 rounded-full overflow-hidden">
                  <div className="h-full bg-gradient-to-r from-green-500 to-teal-500 rounded-full" style={{ width: '94.2%' }} />
                </div>
                <div className="mt-3 flex justify-between text-xs text-gray-500">
                  <span>Resolved: 89</span>
                  <span>Total: 94</span>
                </div>
              </div>
            </div>

            <div className="relative overflow-hidden rounded-xl bg-white/5 backdrop-blur-md border border-white/10 p-6 animate-fade-in">
              <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-yellow-500/20 to-orange-500/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
              <div className="flex items-center mb-4 relative z-10">
                <div className="p-3 rounded-xl bg-gradient-to-r from-yellow-500 to-orange-600">
                  <ExclamationTriangleIcon className="h-6 w-6 text-white" />
                </div>
                <h3 className="text-xl font-semibold text-white ml-3">Critical Alerts</h3>
              </div>
              <p className="text-gray-400 text-sm relative z-10">Stay updated on critical alerts and ensure timely resolutions.</p>
              <div className="mt-4 space-y-2 relative z-10">
                {alerts.slice(0, 3).map(alert => (
                  <div key={alert.id} className={`flex items-center justify-between p-2 rounded-lg border ${alertColors[alert.type]}`}>
                    <span className="text-xs text-gray-300 truncate flex-1">{alert.message}</span>
                    <span className="text-xs text-gray-500 ml-2">{alert.time}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* System Resources */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Resource Usage */}
            <div className="relative overflow-hidden rounded-xl bg-white/5 backdrop-blur-md border border-white/10 p-6 animate-fade-in">
              <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-purple-500/20 to-pink-500/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
              <h3 className="text-xl font-semibold text-white mb-6 relative z-10 flex items-center">
                <CpuChipIcon className="h-6 w-6 mr-2 text-purple-400" />
                System Resources
              </h3>
              <div className="space-y-4 relative z-10">
                <div>
                  <div className="flex justify-between mb-2">
                    <span className="text-sm text-gray-300 flex items-center gap-2">
                      <CpuChipIcon className="h-4 w-4" /> CPU Usage
                    </span>
                    <span className={`text-sm font-semibold ${getMetricStatus(metrics.cpu)}`}>{metrics.cpu}%</span>
                  </div>
                  <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                    <div className={`h-full bg-gradient-to-r ${getMetricColor(metrics.cpu)} rounded-full transition-all duration-500`} style={{ width: `${metrics.cpu}%` }} />
                  </div>
                </div>
                <div>
                  <div className="flex justify-between mb-2">
                    <span className="text-sm text-gray-300 flex items-center gap-2">
                      <CircleStackIcon className="h-4 w-4" /> Memory Usage
                    </span>
                    <span className={`text-sm font-semibold ${getMetricStatus(metrics.memory)}`}>{metrics.memory}%</span>
                  </div>
                  <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                    <div className={`h-full bg-gradient-to-r ${getMetricColor(metrics.memory)} rounded-full transition-all duration-500`} style={{ width: `${metrics.memory}%` }} />
                  </div>
                </div>
                <div>
                  <div className="flex justify-between mb-2">
                    <span className="text-sm text-gray-300 flex items-center gap-2">
                      <CircleStackIcon className="h-4 w-4" /> Disk Usage
                    </span>
                    <span className={`text-sm font-semibold ${getMetricStatus(metrics.disk)}`}>{metrics.disk}%</span>
                  </div>
                  <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                    <div className={`h-full bg-gradient-to-r ${getMetricColor(metrics.disk)} rounded-full transition-all duration-500`} style={{ width: `${metrics.disk}%` }} />
                  </div>
                </div>
                <div>
                  <div className="flex justify-between mb-2">
                    <span className="text-sm text-gray-300 flex items-center gap-2">
                      <WifiIcon className="h-4 w-4" /> Network
                    </span>
                    <span className={`text-sm font-semibold ${getMetricStatus(metrics.network)}`}>{metrics.network}%</span>
                  </div>
                  <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                    <div className={`h-full bg-gradient-to-r ${getMetricColor(metrics.network)} rounded-full transition-all duration-500`} style={{ width: `${metrics.network}%` }} />
                  </div>
                </div>
              </div>
            </div>

            {/* Service Status */}
            <div className="relative overflow-hidden rounded-xl bg-white/5 backdrop-blur-md border border-white/10 p-6 animate-fade-in">
              <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-cyan-500/20 to-blue-500/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
              <h3 className="text-xl font-semibold text-white mb-6 relative z-10 flex items-center">
                <ServerStackIcon className="h-6 w-6 mr-2 text-cyan-400" />
                Service Status
              </h3>
              <div className="space-y-3 relative z-10">
                {systems.map((system, index) => (
                  <div key={index} className="flex items-center justify-between p-3 rounded-lg bg-white/5 hover:bg-white/10 transition-colors">
                    <div className="flex items-center gap-3">
                      <div className={`w-3 h-3 rounded-full ${system.status === 'online' ? 'bg-green-400' : 'bg-yellow-400'} ${system.status === 'online' ? 'animate-pulse' : ''}`} />
                      <span className="text-sm text-gray-300">{system.name}</span>
                    </div>
                    <div className="text-right">
                      <span className="text-xs text-gray-500">{system.uptime}</span>
                      <span className="text-xs text-gray-600 ml-2">• {system.lastCheck}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Grafana Dashboard Placeholder */}
          <div className="relative overflow-hidden rounded-xl bg-white/5 backdrop-blur-md border border-white/10 p-6 animate-fade-in">
            <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-purple-500/20 to-pink-500/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
            <h3 className="text-xl font-semibold text-white mb-4 relative z-10 flex items-center">
              <ChartBarIcon className="h-6 w-6 mr-2 text-purple-400" />
              Grafana Dashboard
            </h3>
            <div className="relative z-10 bg-gray-900/50 rounded-lg p-8 text-center border border-white/10">
              <ChartBarIcon className="h-16 w-16 text-gray-600 mx-auto mb-4" />
              <p className="text-gray-400 mb-2">Grafana Dashboard Integration</p>
              <p className="text-gray-500 text-sm">Configure your Grafana instance to view detailed metrics and visualizations.</p>
              <p className="text-gray-600 text-xs mt-4">To enable: Set GRAFANA_URL in environment variables</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SystemMonitoring;
