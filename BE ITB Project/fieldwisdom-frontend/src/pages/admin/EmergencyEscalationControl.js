import React, { useState } from 'react';
import {
  PhoneIcon,
  ExclamationTriangleIcon,
  BellAlertIcon,
  UserGroupIcon,
  ShieldCheckIcon,
  ClockIcon,
  EnvelopeIcon,
  PlusCircleIcon,
  PencilSquareIcon,
  TrashIcon,
  MagnifyingGlassIcon,
  XMarkIcon,
  CheckCircleIcon,
  ArrowUpCircleIcon,
  ExclamationCircleIcon,
} from '@heroicons/react/24/outline';
import { Card, CardHeader, CardContent } from '../../components/ui/Card';
import Button from '../../components/ui/Button';
import Sidebar from '../../components/Sidebar';
import Navbar from '../../components/Navbar';

// Mock data for emergency contacts
const initialContacts = [
  { id: 1, name: 'Emergency Services', role: 'Police/Fire/Medical', phone: '911', email: 'emergency@service.gov', availability: '24/7', priority: 'critical' },
{ id: 2, name: 'Rahul Patel', role: 'Safety Officer', phone: '+91 98765 43210', email: 'rahul.patel@fieldwisdom.com', availability: '24/7', priority: 'high' },
  { id: 3, name: 'Priya Sharma', role: 'Field Manager', phone: '+91 98765 43211', email: 'priya.sharma@fieldwisdom.com', availability: 'Business Hours', priority: 'high' },
  { id: 4, name: 'Amit Singh', role: 'Senior Technician', phone: '+91 98765 43212', email: 'amit.singh@fieldwisdom.com', availability: 'On-Call', priority: 'medium' },

  { id: 5, name: 'Rajat Mahajan', role: 'HR Manager', phone: '+1 555-0104', email: 'Rajat.b@company.com', availability: 'Business Hours', priority: 'medium' },
];

// Mock escalation rules
const initialRules = [
  { id: 1, name: 'Critical Issue', trigger: 'Severity = Critical', escalationTime: 'Immediate', notify: 'All Managers', status: 'active' },
  { id: 2, name: 'High Priority', trigger: 'Severity = High', escalationTime: '15 min', notify: 'Field Manager', status: 'active' },
  { id: 3, name: 'Medium Priority', trigger: 'Severity = Medium', escalationTime: '1 hour', notify: 'Team Lead', status: 'active' },
  { id: 4, name: 'Low Priority', trigger: 'Severity = Low', escalationTime: '4 hours', notify: 'Assigned Tech', status: 'inactive' },
];

// Mock recent escalations
const initialEscalations = [
  { id: 1, issue: 'Gas Leak Detected', priority: 'critical', status: 'resolved', escalatedTo: 'Arjun Mehta', time: '2 hours ago' },
  { id: 2, issue: 'Power Outage', priority: 'high', status: 'in_progress', escalatedTo: 'Priya Sharma', time: '5 hours ago' },
  { id: 3, issue: 'Equipment Failure', priority: 'medium', status: 'pending', escalatedTo: 'Ishaan Verma', time: '1 day ago' },
  { id: 4, issue: 'Safety Violation', priority: 'high', status: 'resolved', escalatedTo: 'Ananya Iyer', time: '2 days ago' },
];

const priorityColors = {
  critical: 'bg-red-500/20 text-red-400 border-red-500/30',
  high: 'bg-orange-500/20 text-orange-400 border-orange-500/30',
  medium: 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30',
  low: 'bg-green-500/20 text-green-400 border-green-500/30',
};

const statusColors = {
  resolved: 'bg-green-500/20 text-green-400 border-green-500/30',
  in_progress: 'bg-blue-500/20 text-blue-400 border-blue-500/30',
  pending: 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30',
};

const ruleStatusColors = {
  active: 'bg-green-500/20 text-green-400 border-green-500/30',
  inactive: 'bg-gray-500/20 text-gray-400 border-gray-500/30',
};

const EmergencyEscalationControl = ({ userRole, setIsLoggedIn }) => {
  const [contacts, setContacts] = useState(initialContacts);
  const [rules] = useState(initialRules);
  const [escalations] = useState(initialEscalations);
  const [searchQuery, setSearchQuery] = useState('');
  const [showAddModal, setShowAddModal] = useState(false);
  const [newContact, setNewContact] = useState({ name: '', role: '', phone: '', email: '', availability: '24/7', priority: 'medium' });

  // Statistics
  const stats = [
    { label: 'Emergency Contacts', value: contacts.length, icon: PhoneIcon, gradient: 'from-red-500 to-pink-500', change: '+2' },
    { label: 'Active Rules', value: rules.filter(r => r.status === 'active').length, icon: ShieldCheckIcon, gradient: 'from-green-500 to-teal-500', change: '4' },
    { label: 'Pending Escalations', value: escalations.filter(e => e.status === 'pending').length, icon: BellAlertIcon, gradient: 'from-yellow-500 to-orange-500', change: '+1' },
    { label: 'Resolved Today', value: escalations.filter(e => e.status === 'resolved').length, icon: CheckCircleIcon, gradient: 'from-blue-500 to-cyan-500', change: '+3' },
  ];

  const handleAddContact = () => {
    const contact = {
      id: contacts.length + 1,
      ...newContact,
    };
    setContacts([...contacts, contact]);
    setShowAddModal(false);
    setNewContact({ name: '', role: '', phone: '', email: '', availability: '24/7', priority: 'medium' });
  };

  const filteredContacts = contacts.filter(contact => 
    contact.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    contact.role.toLowerCase().includes(searchQuery.toLowerCase())
  );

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
              <h1 className="text-3xl font-bold text-white">Emergency & Escalation Control</h1>
              <p className="text-gray-400 mt-1">Manage emergency contacts and escalation procedures</p>
            </div>
            <Button 
              onClick={() => setShowAddModal(true)}
              className="bg-gradient-to-r from-red-500 to-pink-500 text-white font-semibold px-6 py-3 rounded-lg hover:shadow-lg hover:shadow-red-500/30 transition-all duration-300 transform hover:scale-105 flex items-center gap-2"
            >
              <PlusCircleIcon className="h-5 w-5" />
              Add Contact
            </Button>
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
            {/* Emergency Contacts Card */}
            <div className="relative overflow-hidden rounded-xl bg-white/5 backdrop-blur-md border border-white/10 p-6 animate-fade-in">
              <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-red-500/20 to-pink-500/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
              <div className="flex items-center mb-4 relative z-10">
                <div className="p-3 rounded-xl bg-gradient-to-r from-red-500 to-pink-600">
                  <PhoneIcon className="h-6 w-6 text-white" />
                </div>
                <h3 className="text-xl font-semibold text-white ml-3">Emergency Contacts</h3>
              </div>
              <p className="text-gray-400 text-sm relative z-10">Quick access to emergency contact numbers and personnel.</p>
              <div className="mt-4 space-y-2 relative z-10">
                {contacts.slice(0, 3).map(contact => (
                  <div key={contact.id} className="flex items-center justify-between p-2 rounded-lg bg-white/5">
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 rounded-full bg-red-400" />
                      <span className="text-sm text-gray-300">{contact.name}</span>
                    </div>
                    <span className="text-xs text-gray-500">{contact.phone}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Escalation Rules Card */}
            <div className="relative overflow-hidden rounded-xl bg-white/5 backdrop-blur-md border border-white/10 p-6 animate-fade-in">
              <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-yellow-500/20 to-orange-500/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
              <div className="flex items-center mb-4 relative z-10">
                <div className="p-3 rounded-xl bg-gradient-to-r from-yellow-500 to-orange-600">
                  <ArrowUpCircleIcon className="h-6 w-6 text-white" />
                </div>
                <h3 className="text-xl font-semibold text-white ml-3">Escalation Rules</h3>
              </div>
              <p className="text-gray-400 text-sm relative z-10">Define how issues are escalated based on priority.</p>
              <div className="mt-4 space-y-2 relative z-10">
                {rules.filter(r => r.status === 'active').slice(0, 3).map(rule => (
                  <div key={rule.id} className="flex items-center justify-between p-2 rounded-lg bg-white/5">
                    <span className="text-sm text-gray-300">{rule.name}</span>
                    <span className="text-xs text-gray-500">{rule.escalationTime}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Active Escalations Card */}
            <div className="relative overflow-hidden rounded-xl bg-white/5 backdrop-blur-md border border-white/10 p-6 animate-fade-in">
              <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-blue-500/20 to-cyan-500/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
              <div className="flex items-center mb-4 relative z-10">
                <div className="p-3 rounded-xl bg-gradient-to-r from-blue-500 to-cyan-600">
                  <BellAlertIcon className="h-6 w-6 text-white" />
                </div>
                <h3 className="text-xl font-semibold text-white ml-3">Active Escalations</h3>
              </div>
              <p className="text-gray-400 text-sm relative z-10">Monitor and track ongoing escalations.</p>
              <div className="mt-4 space-y-2 relative z-10">
                {escalations.filter(e => e.status !== 'resolved').slice(0, 3).map(esc => (
                  <div key={esc.id} className="flex items-center justify-between p-2 rounded-lg bg-white/5">
                    <span className="text-sm text-gray-300 truncate flex-1">{esc.issue}</span>
                    <span className={`text-xs px-2 py-0.5 rounded-full ${priorityColors[esc.priority]}`}>{esc.priority}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Emergency Contacts Table */}
          <div className="relative overflow-hidden rounded-xl bg-white/5 backdrop-blur-md border border-white/10 animate-fade-in">
            <div className="p-6 border-b border-white/10">
              <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                <h3 className="text-xl font-semibold text-white flex items-center">
                  <UserGroupIcon className="h-6 w-6 mr-2 text-red-400" />
                  Emergency Contacts
                  <span className="ml-2 text-sm text-gray-400 font-normal">({filteredContacts.length})</span>
                </h3>
                <div className="relative">
                  <MagnifyingGlassIcon className="h-5 w-5 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                  <input
                    type="text"
                    placeholder="Search contacts..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-10 pr-4 py-2 bg-white/5 border border-white/10 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-red-500 focus:ring-1 focus:ring-red-500 transition-all"
                  />
                </div>
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-white/5">
                  <tr>
                    <th className="px-6 py-4 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">Name</th>
                    <th className="px-6 py-4 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">Role</th>
                    <th className="px-6 py-4 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">Phone</th>
                    <th className="px-6 py-4 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">Email</th>
                    <th className="px-6 py-4 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">Availability</th>
                    <th className="px-6 py-4 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">Priority</th>
                    <th className="px-6 py-4 text-right text-xs font-medium text-gray-400 uppercase tracking-wider">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/10">
                  {filteredContacts.map((contact) => (
                    <tr key={contact.id} className="hover:bg-white/5 transition-colors">
                      <td className="px-6 py-4">
                        <div className="flex items-center">
                          <div className="h-10 w-10 rounded-full bg-gradient-to-r from-red-500 to-pink-500 flex items-center justify-center">
                            <span className="text-white font-semibold text-sm">{contact.name.split(' ').map(n => n[0]).join('')}</span>
                          </div>
                          <span className="ml-3 text-sm font-medium text-white">{contact.name}</span>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-300">{contact.role}</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-300">{contact.phone}</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-300">{contact.email}</td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className="text-sm text-gray-400">{contact.availability}</span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className={`px-3 py-1 rounded-full text-xs font-medium border ${priorityColors[contact.priority]}`}>
                          {contact.priority.charAt(0).toUpperCase() + contact.priority.slice(1)}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                        <div className="flex items-center justify-end gap-2">
                          <button className="p-2 rounded-lg bg-blue-500/20 text-blue-400 hover:bg-blue-500/30 transition-colors" title="Edit">
                            <PencilSquareIcon className="h-4 w-4" />
                          </button>
                          <button className="p-2 rounded-lg bg-red-500/20 text-red-400 hover:bg-red-500/30 transition-colors" title="Delete">
                            <TrashIcon className="h-4 w-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Escalation Rules & Recent Escalations */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Escalation Rules */}
            <div className="relative overflow-hidden rounded-xl bg-white/5 backdrop-blur-md border border-white/10 p-6 animate-fade-in">
              <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-green-500/20 to-teal-500/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
              <h3 className="text-xl font-semibold text-white mb-6 relative z-10 flex items-center">
                <ShieldCheckIcon className="h-6 w-6 mr-2 text-green-400" />
                Escalation Rules
              </h3>
              <div className="space-y-3 relative z-10">
                {rules.map(rule => (
                  <div key={rule.id} className="flex items-center justify-between p-3 rounded-lg bg-white/5 hover:bg-white/10 transition-colors">
                    <div>
                      <div className="text-sm font-medium text-white">{rule.name}</div>
                      <div className="text-xs text-gray-500">{rule.trigger} → {rule.notify}</div>
                    </div>
                    <div className="text-right">
                      <span className={`px-2 py-1 rounded-full text-xs font-medium border ${ruleStatusColors[rule.status]}`}>
                        {rule.status}
                      </span>
                      <div className="text-xs text-gray-500 mt-1">{rule.escalationTime}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Recent Escalations */}
            <div className="relative overflow-hidden rounded-xl bg-white/5 backdrop-blur-md border border-white/10 p-6 animate-fade-in">
              <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-purple-500/20 to-pink-500/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
              <h3 className="text-xl font-semibold text-white mb-6 relative z-10 flex items-center">
                <ExclamationCircleIcon className="h-6 w-6 mr-2 text-purple-400" />
                Recent Escalations
              </h3>
              <div className="space-y-3 relative z-10">
                {escalations.map(esc => (
                  <div key={esc.id} className="flex items-center justify-between p-3 rounded-lg bg-white/5 hover:bg-white/10 transition-colors">
                    <div className="flex-1">
                      <div className="text-sm font-medium text-white">{esc.issue}</div>
                      <div className="text-xs text-gray-500">Escalated to: {esc.escalatedTo}</div>
                    </div>
                    <div className="text-right">
                      <span className={`px-2 py-1 rounded-full text-xs font-medium border ${priorityColors[esc.priority]}`}>
                        {esc.priority}
                      </span>
                      <div className="text-xs text-gray-500 mt-1">{esc.time}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Add Contact Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" onClick={() => setShowAddModal(false)} />
          <div className="relative bg-gray-800 rounded-2xl border border-white/10 p-6 w-full max-w-md animate-fade-in shadow-2xl">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-semibold text-white">Add Emergency Contact</h3>
              <button onClick={() => setShowAddModal(false)} className="p-2 rounded-lg hover:bg-white/10 transition-colors">
                <XMarkIcon className="h-5 w-5 text-gray-400" />
              </button>
            </div>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Name</label>
                <input
                  type="text"
                  value={newContact.name}
                  onChange={(e) => setNewContact({ ...newContact, name: e.target.value })}
                  className="w-full px-4 py-2 bg-white/5 border border-white/10 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-red-500"
                  placeholder="Enter name"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Role</label>
                <input
                  type="text"
                  value={newContact.role}
                  onChange={(e) => setNewContact({ ...newContact, role: e.target.value })}
                  className="w-full px-4 py-2 bg-white/5 border border-white/10 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-red-500"
                  placeholder="Enter role"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Phone</label>
                <input
                  type="text"
                  value={newContact.phone}
                  onChange={(e) => setNewContact({ ...newContact, phone: e.target.value })}
                  className="w-full px-4 py-2 bg-white/5 border border-white/10 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-red-500"
                  placeholder="Enter phone number"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Email</label>
                <input
                  type="email"
                  value={newContact.email}
                  onChange={(e) => setNewContact({ ...newContact, email: e.target.value })}
                  className="w-full px-4 py-2 bg-white/5 border border-white/10 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-red-500"
                  placeholder="Enter email"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Availability</label>
                <select
                  value={newContact.availability}
                  onChange={(e) => setNewContact({ ...newContact, availability: e.target.value })}
                  className="w-full px-4 py-2 bg-white/5 border border-white/10 rounded-lg text-white focus:outline-none focus:border-red-500"
                >
                  <option value="24/7" className="bg-gray-800">24/7</option>
                  <option value="Business Hours" className="bg-gray-800">Business Hours</option>
                  <option value="On-Call" className="bg-gray-800">On-Call</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Priority</label>
                <select
                  value={newContact.priority}
                  onChange={(e) => setNewContact({ ...newContact, priority: e.target.value })}
                  className="w-full px-4 py-2 bg-white/5 border border-white/10 rounded-lg text-white focus:outline-none focus:border-red-500"
                >
                  <option value="critical" className="bg-gray-800">Critical</option>
                  <option value="high" className="bg-gray-800">High</option>
                  <option value="medium" className="bg-gray-800">Medium</option>
                  <option value="low" className="bg-gray-800">Low</option>
                </select>
              </div>
            </div>
            <div className="flex gap-3 mt-6">
              <Button
                onClick={() => setShowAddModal(false)}
                className="flex-1 border border-white/20 text-white px-4 py-2 rounded-lg hover:bg-white/10 transition-all"
              >
                Cancel
              </Button>
              <Button
                onClick={handleAddContact}
                disabled={!newContact.name || !newContact.phone}
                className="flex-1 bg-gradient-to-r from-red-500 to-pink-500 text-white font-semibold px-4 py-2 rounded-lg hover:shadow-lg hover:shadow-red-500/30 transition-all disabled:opacity-50"
              >
                Add Contact
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default EmergencyEscalationControl;
