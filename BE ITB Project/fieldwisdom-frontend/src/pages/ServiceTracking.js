import React, { useState } from 'react';
import {
  CheckCircleIcon,
  ClockIcon,
  TruckIcon,
  MapPinIcon,
  UserIcon,
  PhoneIcon,
  CalendarIcon,
  ArrowPathIcon,
  CurrencyRupeeIcon,
  WrenchScrewdriverIcon,
} from '@heroicons/react/24/outline';
import { Card, CardHeader, CardTitle, CardContent } from '../components/ui/Card';

const ServiceTracking = () => {
  const [activeView, setActiveView] = useState('all');
  const [services] = useState([
    {
      id: 'SVC-2025-001',
      title: 'Pump Motor Installation',
      description: 'Installation of new pump motor at Field Station A',
      status: 'completed',
      priority: 'high',
      assignment: {
        technician: 'Rajesh Kumar',
        phone: '+91 98765 43210',
        email: 'rajesh.kumar@fieldwisdom.com',
      },
      location: 'Field Station A, Plant Section 2',
      coordinates: { lat: 19.0760, lng: 72.8777 },
      startDate: '2025-02-10',
      completionDate: '2025-02-14',
      estimatedDuration: '4 hours',
      actualDuration: '3.5 hours',
      progress: 100,
      timeline: [
        { status: 'scheduled', date: '2025-02-10 08:00 AM', note: 'Service scheduled' },
        { status: 'in-progress', date: '2025-02-10 09:30 AM', note: 'Technician arrived' },
        { status: 'completed', date: '2025-02-14 04:00 PM', note: 'Installation completed successfully' },
      ],
      parts: [
        { name: 'Pump Motor 3HP', qty: 1, status: 'installed' },
        { name: 'Motor Coupling', qty: 1, status: 'installed' },
        { name: 'Oil Seal', qty: 2, status: 'installed' },
      ],
      cost: {
        labor: 5001,
        parts: 28000,
        total: 33000,
      },
    },
    {
      id: 'SVC-2025-002',
      title: 'Pressure Gauge Calibration',
      description: 'Calibration of pressure measurement gauges',
      status: 'in-progress',
      priority: 'medium',
      assignment: {
        technician: 'Priya Sharma',
        phone: '+91 87654 32109',
        email: 'priya.sharma@fieldwisdom.com',
      },
      location: 'Field Station B, Control Room',
      coordinates: { lat: 19.0850, lng: 72.8900 },
      startDate: '2025-02-13',
      completionDate: null,
      estimatedDuration: '2 hours',
      actualDuration: '1 hour',
      progress: 60,
      timeline: [
        { status: 'scheduled', date: '2025-02-13 10:00 AM', note: 'Service scheduled' },
        { status: 'in-progress', date: '2025-02-14 02:15 PM', note: 'Work in progress' },
      ],
      parts: [
        { name: 'Calibration Weight Set', qty: 1, status: 'in-use' },
        { name: 'Test Oil', qty: 1, status: 'in-use' },
      ],
      cost: {
        labor: 2500,
        parts: 1200,
        total: 3700,
      },
    },
    {
      id: 'SVC-2025-003',
      title: 'Pipe Maintenance & Repair',
      description: 'Replacement of damaged steel pipes in distribution network',
      status: 'pending',
      priority: 'high',
      assignment: {
        technician: 'Arun Patel',
        phone: '+91 76543 21098',
        email: 'arun.patel@fieldwisdom.com',
      },
      location: 'Field Station C, Distribution Zone',
      coordinates: { lat: 19.0950, lng: 72.9050 },
      startDate: '2025-02-16',
      completionDate: null,
      estimatedDuration: '6 hours',
      actualDuration: null,
      progress: 0,
      timeline: [
        { status: 'scheduled', date: '2025-02-16 08:00 AM', note: 'Service scheduled' },
      ],
      parts: [
        { name: 'Steel Pipe 2"', qty: 4, status: 'pending' },
        { name: 'Pipe Fittings', qty: 8, status: 'pending' },
        { name: 'Sealing Tape', qty: 2, status: 'pending' },
      ],
      cost: {
        labor: 6000,
        parts: 8500,
        total: 14500,
      },
    },
    {
      id: 'SVC-2025-004',
      title: 'Generator Maintenance',
      description: 'Annual maintenance check for backup generator',
      status: 'in-progress',
      priority: 'medium',
      assignment: {
        technician: 'Amit Singh',
        phone: '+91 65432 10987',
        email: 'amit.singh@fieldwisdom.com',
      },
      location: 'Field Station A, Power House',
      coordinates: { lat: 19.0700, lng: 72.8750 },
      startDate: '2025-02-15',
      completionDate: null,
      estimatedDuration: '3 hours',
      actualDuration: '1.5 hours',
      progress: 45,
      timeline: [
        { status: 'scheduled', date: '2025-02-15 09:00 AM', note: 'Service scheduled' },
        { status: 'in-progress', date: '2025-02-15 09:30 AM', note: 'Inspection started' },
      ],
      parts: [
        { name: 'Engine Oil', qty: 2, status: 'in-use' },
        { name: 'Air Filter', qty: 1, status: 'pending' },
      ],
      cost: {
        labor: 3000,
        parts: 2500,
        total: 5500,
      },
    },
  ]);

  const getStatusColor = (status) => {
    switch (status) {
      case 'completed':
        return 'bg-green-500/20 text-green-400 border-green-500/30';
      case 'in-progress':
        return 'bg-blue-500/20 text-blue-400 border-blue-500/30';
      case 'pending':
        return 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30';
      case 'cancelled':
        return 'bg-red-500/20 text-red-400 border-red-500/30';
      default:
        return 'bg-gray-500/20 text-gray-400 border-gray-500/30';
    }
  };

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'critical':
        return 'text-red-400 bg-red-500/20 border-red-500/30';
      case 'high':
        return 'text-orange-400 bg-orange-500/20 border-orange-500/30';
      case 'medium':
        return 'text-yellow-400 bg-yellow-500/20 border-yellow-500/30';
      case 'low':
        return 'text-green-400 bg-green-500/20 border-green-500/30';
      default:
        return 'text-gray-400 bg-gray-500/20 border-gray-500/30';
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'completed':
        return <CheckCircleIcon className="h-5 w-5 text-green-400" />;
      case 'in-progress':
        return <ArrowPathIcon className="h-5 w-5 text-blue-400 animate-spin" />;
      case 'pending':
        return <ClockIcon className="h-5 w-5 text-yellow-400" />;
      default:
        return <TruckIcon className="h-5 w-5 text-gray-400" />;
    }
  };

  const filteredServices = activeView === 'all' 
    ? services 
    : services.filter((s) => s.status === activeView);

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Enhanced Header with Animated Gradient */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-slate-900 via-gray-900 to-slate-900 border border-white/10 p-8">
        {/* Animated floating orbs */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-br from-blue-500/30 to-indigo-500/30 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-gradient-to-tr from-cyan-500/20 to-blue-500/20 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
        <div className="absolute top-1/2 left-1/2 w-48 h-48 bg-indigo-500/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '2s' }}></div>
        
        {/* Grid pattern overlay */}
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iMC4wMyI+PHBhdGggZD0iTTM2IDM0djItSDI0di0yaDEyek0zNiA2NHYySDI0di0yaDEyeiIvPjwvZz48L2c+PC9zdmc+')] opacity-30"></div>
        
        <div className="relative flex items-center justify-between">
          <div className="flex items-center gap-6">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-br from-blue-500 to-indigo-500 rounded-2xl blur-lg opacity-75 animate-pulse"></div>
              <div className="relative p-4 bg-gradient-to-br from-blue-500 to-indigo-500 rounded-2xl shadow-xl">
                <TruckIcon className="h-10 w-10 text-white" />
              </div>
            </div>
            <div>
              <h1 className="text-4xl font-bold text-white mb-2 tracking-tight">
                Service <span className="bg-gradient-to-r from-blue-400 to-indigo-400 bg-clip-text text-transparent">Tracking</span>
              </h1>
              <p className="text-gray-400 text-lg">Monitor all service requests and their real-time status</p>
              <div className="flex items-center gap-4 mt-3">
                <span className="flex items-center gap-1.5 text-sm text-gray-500">
                  <ClockIcon className="h-4 w-4" />
                  Live updates
                </span>
                <span className="flex items-center gap-1.5 text-sm text-gray-500">
                  <MapPinIcon className="h-4 w-4" />
                  Location tracked
                </span>
              </div>
            </div>
          </div>
          
          {/* Stats Pills */}
          <div className="hidden lg:flex items-center gap-3">
            <div className="px-4 py-2 bg-white/10 rounded-xl border border-white/10 backdrop-blur-sm">
              <div className="text-2xl font-bold text-white">{services.length}</div>
              <div className="text-xs text-gray-400">Total</div>
            </div>
            <div className="px-4 py-2 bg-green-500/20 rounded-xl border border-green-500/30 backdrop-blur-sm">
              <div className="text-2xl font-bold text-green-400">{services.filter((s) => s.status === 'completed').length}</div>
              <div className="text-xs text-green-400/70">Completed</div>
            </div>
            <div className="px-4 py-2 bg-blue-500/20 rounded-xl border border-blue-500/30 backdrop-blur-sm">
              <div className="text-2xl font-bold text-blue-400">{services.filter((s) => s.status === 'in-progress').length}</div>
              <div className="text-xs text-blue-400/70">In Progress</div>
            </div>
            <div className="px-4 py-2 bg-yellow-500/20 rounded-xl border border-yellow-500/30 backdrop-blur-sm">
              <div className="text-2xl font-bold text-yellow-400">{services.filter((s) => s.status === 'pending').length}</div>
              <div className="text-xs text-yellow-400/70">Pending</div>
            </div>
          </div>
        </div>
      </div>

      {/* Enhanced Filter Tabs with Pill Design */}
      <div className="flex flex-wrap gap-3">
        {['all', 'completed', 'in-progress', 'pending'].map((view) => (
          <button
            key={view}
            onClick={() => setActiveView(view)}
            className={`relative px-5 py-2.5 rounded-xl font-medium transition-all duration-300 ${
              activeView === view
                ? 'bg-gradient-to-r from-blue-500 to-indigo-500 text-white shadow-lg shadow-blue-500/25'
                : 'bg-white/5 text-gray-400 hover:bg-white/10 hover:text-white border border-white/10'
            }`}
          >
            <span className="flex items-center gap-2">
              {view === 'all' && <TruckIcon className="h-4 w-4" />}
              {view === 'completed' && <CheckCircleIcon className="h-4 w-4" />}
              {view === 'in-progress' && <ArrowPathIcon className="h-4 w-4" />}
              {view === 'pending' && <ClockIcon className="h-4 w-4" />}
              {view.charAt(0).toUpperCase() + view.slice(1).replace('-', ' ')}
            </span>
            {activeView === view && (
              <div className="absolute inset-0 bg-white/20 rounded-xl animate-pulse"></div>
            )}
          </button>
        ))}
      </div>

      {/* Services List with Enhanced Cards */}
      <div className="space-y-4">
        {filteredServices.map((service, index) => (
          <div
            key={service.id}
            className="group relative overflow-hidden rounded-2xl bg-gradient-to-br from-gray-900/80 to-gray-800/80 backdrop-blur-xl border border-white/10 hover:border-white/20 transition-all duration-300 animate-fade-in"
            style={{ animationDelay: `${index * 100}ms` }}
          >
            {/* Decorative elements */}
            <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-blue-500/10 to-indigo-500/10 rounded-full blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
            
            <div className="relative z-10 p-6">
              <div className="flex items-start justify-between mb-6">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-3">
                    {getStatusIcon(service.status)}
                    <h3 className="text-xl font-semibold text-white group-hover:text-blue-400 transition-colors">{service.title}</h3>
                  </div>
                  <p className="text-gray-400 text-sm mb-2">{service.description}</p>
                  <p className="text-xs text-gray-500 font-mono bg-white/5 px-2 py-1 rounded inline-block border border-white/5">{service.id}</p>
                </div>
                <div className="flex gap-2">
                  <span className={`px-3 py-1.5 rounded-full text-xs font-medium border ${getStatusColor(service.status)}`}>
                    {service.status === 'completed' && '✓ '}
                    {service.status === 'in-progress' && '↻ '}
                    {service.status === 'pending' && '⏳ '}
                    {service.status.charAt(0).toUpperCase() + service.status.slice(1).replace('-', ' ')}
                  </span>
                  <span className={`px-3 py-1.5 rounded-full text-xs font-medium border ${getPriorityColor(service.priority)}`}>
                    {service.priority.charAt(0).toUpperCase() + service.priority.slice(1)}
                  </span>
                </div>
              </div>

              {/* Enhanced Progress Bar */}
              <div className="mb-6">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm font-medium text-gray-300">Progress</span>
                  <span className="text-sm font-bold text-white">{service.progress}%</span>
                </div>
                <div className="w-full bg-white/10 rounded-full h-2.5 overflow-hidden">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-blue-500 to-indigo-500 shadow-lg shadow-blue-500/50 transition-all duration-700"
                    style={{ width: `${service.progress}%` }}
                  />
                </div>
              </div>

              {/* Details Grid */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                {/* Location */}
                <div className="flex items-start gap-3 p-3 bg-white/5 rounded-xl border border-white/10">
                  <div className="p-2 bg-blue-500/20 rounded-lg">
                    <MapPinIcon className="h-5 w-5 text-blue-400" />
                  </div>
                  <div>
                    <p className="text-xs text-gray-500">Location</p>
                    <p className="text-sm font-medium text-white">{service.location}</p>
                  </div>
                </div>

                {/* Technician */}
                <div className="flex items-start gap-3 p-3 bg-white/5 rounded-xl border border-white/10">
                  <div className="p-2 bg-indigo-500/20 rounded-lg">
                    <UserIcon className="h-5 w-5 text-indigo-400" />
                  </div>
                  <div>
                    <p className="text-xs text-gray-500">Assigned To</p>
                    <p className="text-sm font-medium text-white">{service.assignment.technician}</p>
                    <a
                      href={`tel:${service.assignment.phone}`}
                      className="text-xs text-blue-400 hover:text-blue-300 flex items-center gap-1 mt-1"
                    >
                      <PhoneIcon className="h-3 w-3" />
                      {service.assignment.phone}
                    </a>
                  </div>
                </div>

                {/* Timeline */}
                <div className="flex items-start gap-3 p-3 bg-white/5 rounded-xl border border-white/10">
                  <div className="p-2 bg-purple-500/20 rounded-lg">
                    <CalendarIcon className="h-5 w-5 text-purple-400" />
                  </div>
                  <div>
                    <p className="text-xs text-gray-500">Timeline</p>
                    <p className="text-sm font-medium text-white">
                      {service.startDate}
                      {service.completionDate && ` → ${service.completionDate}`}
                    </p>
                    <p className="text-xs text-gray-400">Est: {service.estimatedDuration}</p>
                  </div>
                </div>
              </div>

              {/* Timeline Visualization */}
              <div className="mb-6 p-4 bg-white/5 rounded-xl border border-white/10">
                <h4 className="text-sm font-medium text-gray-300 mb-3 flex items-center gap-2">
                  <ClockIcon className="h-4 w-4 text-gray-400" />
                  Service Timeline
                </h4>
                <div className="flex items-center gap-2 overflow-x-auto pb-2">
                  {service.timeline.map((event, idx) => (
                    <React.Fragment key={idx}>
                      <div className="flex flex-col items-center min-w-[100px]">
                        <div className={`w-3 h-3 rounded-full ${
                          event.status === 'completed' ? 'bg-green-500' :
                          event.status === 'in-progress' ? 'bg-blue-500 animate-pulse' :
                          'bg-yellow-500'
                        }`}></div>
                        <p className="text-xs text-gray-400 mt-2 text-center">{event.note}</p>
                        <p className="text-[10px] text-gray-500 mt-1">{event.date.split(' ')[0]}</p>
                      </div>
                      {idx < service.timeline.length - 1 && (
                        <div className="flex-1 h-0.5 bg-gradient-to-r from-white/20 to-transparent min-w-[20px]"></div>
                      )}
                    </React.Fragment>
                  ))}
                </div>
              </div>

              {/* Parts & Cost */}
              {service.parts.length > 0 && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {/* Parts */}
                  <div className="p-4 bg-white/5 rounded-xl border border-white/10">
                    <h4 className="text-sm font-medium text-gray-300 mb-3 flex items-center gap-2">
                      <WrenchScrewdriverIcon className="h-4 w-4 text-gray-400" />
                      Parts Used
                    </h4>
                    <div className="space-y-2">
                      {service.parts.map((part, idx) => (
                        <div key={idx} className="flex justify-between items-center p-2 bg-white/5 rounded-lg">
                          <div>
                            <p className="text-sm text-white">{part.name}</p>
                            <p className="text-xs text-gray-500">Qty: {part.qty}</p>
                          </div>
                          <span className={`px-2 py-1 rounded text-xs font-medium ${
                            part.status === 'installed'
                              ? 'bg-green-500/20 text-green-400'
                              : part.status === 'in-use'
                              ? 'bg-blue-500/20 text-blue-400'
                              : 'bg-yellow-500/20 text-yellow-400'
                          }`}>
                            {part.status.charAt(0).toUpperCase() + part.status.slice(1)}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Cost Summary */}
                  <div className="p-4 bg-gradient-to-br from-blue-500/10 to-indigo-500/10 rounded-xl border border-blue-500/20">
                    <h4 className="text-sm font-medium text-gray-300 mb-3 flex items-center gap-2">
                      <CurrencyRupeeIcon className="h-4 w-4 text-gray-400" />
                      Cost Summary
                    </h4>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between text-gray-400">
                        <span>Labor Cost:</span>
                        <span className="text-white font-medium">₹{service.cost.labor.toLocaleString()}</span>
                      </div>
                      <div className="flex justify-between text-gray-400">
                        <span>Parts Cost:</span>
                        <span className="text-white font-medium">₹{service.cost.parts.toLocaleString()}</span>
                      </div>
                      <div className="flex justify-between text-gray-900 font-semibold border-t border-white/20 pt-2 mt-2">
                        <span className="text-white">Total Cost:</span>
                        <span className="text-lg bg-gradient-to-r from-blue-400 to-indigo-400 bg-clip-text text-transparent">
                          ₹{service.cost.total.toLocaleString()}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ServiceTracking;
