import React, { useState, useEffect } from 'react';
import {
  UserGroupIcon,
  KeyIcon,
  PlusCircleIcon,
  MagnifyingGlassIcon,
  PencilSquareIcon,
  TrashIcon,
  EyeIcon,
  XMarkIcon,
  CheckCircleIcon,
  XCircleIcon,
  ArrowDownTrayIcon,
  ClockIcon,
} from '@heroicons/react/24/outline';
import { Card, CardHeader, CardContent } from '../../components/ui/Card';
import Button from '../../components/ui/Button';
import Sidebar from '../../components/Sidebar';
import Navbar from '../../components/Navbar';

// Mock data for users
// Mock data for users with updated names
const initialUsers = [
  { id: 1, name: 'Arjun Mehta', email: 'arjun.mehta@example.com', role: 'admin', status: 'active', createdAt: '2024-01-15' },
  { id: 2, name: 'Priya Sharma', email: 'priya.sharma@example.com', role: 'senior_technician', status: 'active', createdAt: '2024-02-20' },
  { id: 3, name: 'Ishaan Verma', email: 'ishaan.verma@example.com', role: 'junior_technician', status: 'active', createdAt: '2024-03-10' },
  { id: 4, name: 'Ananya Iyer', email: 'ananya.iyer@example.com', role: 'client', status: 'inactive', createdAt: '2024-01-25' },
  { id: 5, name: 'Rahul Deshmukh', email: 'rahul.deshmukh@example.com', role: 'senior_technician', status: 'active', createdAt: '2024-04-05' },
  { id: 6, name: 'Sania Mirza', email: 'sania.mirza@example.com', role: 'junior_technician', status: 'active', createdAt: '2024-04-12' },
  { id: 7, name: 'Aditya Rao', email: 'aditya.rao@example.com', role: 'client', status: 'pending', createdAt: '2024-05-01' },
  { id: 8, name: 'Deepika Padukone', email: 'deepika.p@example.com', role: 'senior_technician', status: 'active', createdAt: '2024-02-28' },
];

const roleColors = {
  admin: 'bg-gradient-to-r from-violet-500 to-purple-600',
  senior_technician: 'bg-gradient-to-r from-blue-500 to-cyan-600',
  junior_technician: 'bg-gradient-to-r from-green-500 to-teal-600',
  client: 'bg-gradient-to-r from-orange-500 to-amber-600',
};

const roleLabels = {
  admin: 'Admin',
  senior_technician: 'Senior Technician',
  junior_technician: 'Junior Technician',
  client: 'Client',
};

const statusColors = {
  active: 'bg-green-500/20 text-green-400 border-green-500/30',
  inactive: 'bg-gray-500/20 text-gray-400 border-gray-500/30',
  pending: 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30',
};

const UserRoleManagement = ({ userRole, setIsLoggedIn }) => {
  const [users, setUsers] = useState(initialUsers);
  const [searchQuery, setSearchQuery] = useState('');
  const [roleFilter, setRoleFilter] = useState('all');
  const [showAddModal, setShowAddModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [selectedUser, setSelectedUser] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [newUser, setNewUser] = useState({ name: '', email: '', role: 'junior_technician', status: 'active' });
  const itemsPerPage = 5;

  // Filter users based on search and role
  const filteredUsers = users.filter(user => {
    const matchesSearch = user.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          user.email.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesRole = roleFilter === 'all' || user.role === roleFilter;
    return matchesSearch && matchesRole;
  });

  // Pagination
  const totalPages = Math.ceil(filteredUsers.length / itemsPerPage);
  const paginatedUsers = filteredUsers.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  // Statistics
  const stats = [
    { label: 'Total Users', value: users.length, icon: UserGroupIcon, gradient: 'from-violet-500 to-pink-500', change: '+12%' },
    { label: 'Active Users', value: users.filter(u => u.status === 'active').length, icon: CheckCircleIcon, gradient: 'from-green-500 to-teal-500', change: '+8%' },
    { label: 'Pending Requests', value: users.filter(u => u.status === 'pending').length, icon: ClockIcon, gradient: 'from-yellow-500 to-orange-500', change: '+3' },
    { label: 'Inactive Users', value: users.filter(u => u.status === 'inactive').length, icon: XCircleIcon, gradient: 'from-red-500 to-pink-500', change: '-2' },
  ];

  const handleAddUser = () => {
    const user = {
      id: users.length + 1,
      ...newUser,
      createdAt: new Date().toISOString().split('T')[0],
    };
    setUsers([...users, user]);
    setShowAddModal(false);
    setNewUser({ name: '', email: '', role: 'junior_technician', status: 'active' });
  };

  const handleEditUser = () => {
    setUsers(users.map(u => u.id === selectedUser.id ? selectedUser : u));
    setShowEditModal(false);
    setSelectedUser(null);
  };

  const handleDeleteUser = () => {
    setUsers(users.filter(u => u.id !== selectedUser.id));
    setShowDeleteModal(false);
    setSelectedUser(null);
  };

  const openEditModal = (user) => {
    setSelectedUser({ ...user });
    setShowEditModal(true);
  };

  const openDeleteModal = (user) => {
    setSelectedUser(user);
    setShowDeleteModal(true);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-black">
      <Navbar setIsLoggedIn={setIsLoggedIn} userRole={userRole} />
      
      <div className="flex">
        {/* Sidebar */}
        <div className="fixed left-0 top-16 h-[calc(100vh-4rem)] w-64">
          <Sidebar userRole={userRole} />
        </div>

        {/* Main Content */}
        <div className="flex-1 ml-64 p-8 pt-24 space-y-6 animate-fade-in">
          {/* Header */}
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div>
              <h1 className="text-3xl font-bold text-white">User & Role Management</h1>
              <p className="text-gray-400 mt-1">Manage users and their access permissions</p>
            </div>
            <Button 
              onClick={() => setShowAddModal(true)}
              className="bg-gradient-to-r from-violet-500 to-pink-500 text-white font-semibold px-6 py-3 rounded-lg hover:shadow-lg hover:shadow-pink-500/30 transition-all duration-300 transform hover:scale-105 flex items-center gap-2"
            >
              <PlusCircleIcon className="h-5 w-5" />
              Add New User
            </Button>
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

          {/* User Management Cards */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Add Users & Assign Roles Card */}
            <div className="relative overflow-hidden rounded-xl bg-white/5 backdrop-blur-md border border-white/10 p-6 animate-fade-in">
              <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-green-500/20 to-teal-500/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
              <div className="flex items-center mb-4 relative z-10">
                <div className="p-3 rounded-xl bg-gradient-to-r from-green-500 to-teal-600">
                  <PlusCircleIcon className="h-6 w-6 text-white" />
                </div>
                <h3 className="text-xl font-semibold text-white ml-3">Add Users & Assign Roles</h3>
              </div>
              <p className="text-gray-400 text-sm relative z-10">Create new users and assign appropriate roles to manage access levels. Users will receive email notifications with login credentials.</p>
              <div className="mt-4 flex flex-wrap gap-2 relative z-10">
                <span className="px-3 py-1 rounded-full bg-green-500/20 text-green-400 text-xs">Quick Add</span>
                <span className="px-3 py-1 rounded-full bg-blue-500/20 text-blue-400 text-xs">Bulk Import</span>
                <span className="px-3 py-1 rounded-full bg-purple-500/20 text-purple-400 text-xs">Role Assignment</span>
              </div>
            </div>

            {/* Manage Access Card */}
            <div className="relative overflow-hidden rounded-xl bg-white/5 backdrop-blur-md border border-white/10 p-6 animate-fade-in">
              <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-blue-500/20 to-cyan-500/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
              <div className="flex items-center mb-4 relative z-10">
                <div className="p-3 rounded-xl bg-gradient-to-r from-blue-500 to-cyan-600">
                  <KeyIcon className="h-6 w-6 text-white" />
                </div>
                <h3 className="text-xl font-semibold text-white ml-3">Manage Access Levels</h3>
              </div>
              <p className="text-gray-400 text-sm relative z-10">Control access permissions for clients, junior technicians, and senior technicians. Modify permissions anytime based on requirements.</p>
              <div className="mt-4 flex flex-wrap gap-2 relative z-10">
                <span className="px-3 py-1 rounded-full bg-violet-500/20 text-violet-400 text-xs">Admin</span>
                <span className="px-3 py-1 rounded-full bg-cyan-500/20 text-cyan-400 text-xs">Senior Tech</span>
                <span className="px-3 py-1 rounded-full bg-teal-500/20 text-teal-400 text-xs">Junior Tech</span>
                <span className="px-3 py-1 rounded-full bg-amber-500/20 text-amber-400 text-xs">Client</span>
              </div>
            </div>
          </div>

          {/* User Table */}
          <div className="relative overflow-hidden rounded-xl bg-white/5 backdrop-blur-md border border-white/10 animate-fade-in">
            {/* Table Header with Search and Filter */}
            <div className="p-6 border-b border-white/10">
              <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                <h3 className="text-xl font-semibold text-white flex items-center">
                  <UserGroupIcon className="h-6 w-6 mr-2 text-violet-400" />
                  All Users
                  <span className="ml-2 text-sm text-gray-400 font-normal">({filteredUsers.length})</span>
                </h3>
                <div className="flex flex-col sm:flex-row gap-3">
                  {/* Search */}
                  <div className="relative">
                    <MagnifyingGlassIcon className="h-5 w-5 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                    <input
                      type="text"
                      placeholder="Search users..."
                      value={searchQuery}
                      onChange={(e) => { setSearchQuery(e.target.value); setCurrentPage(1); }}
                      className="pl-10 pr-4 py-2 bg-white/5 border border-white/10 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-violet-500 focus:ring-1 focus:ring-violet-500 transition-all"
                    />
                  </div>
                  {/* Role Filter */}
                  <select
                    value={roleFilter}
                    onChange={(e) => { setRoleFilter(e.target.value); setCurrentPage(1); }}
                    className="px-4 py-2 bg-white/5 border border-white/10 rounded-lg text-white focus:outline-none focus:border-violet-500 focus:ring-1 focus:ring-violet-500 transition-all appearance-none cursor-pointer"
                  >
                    <option value="all" className="bg-gray-800">All Roles</option>
                    <option value="admin" className="bg-gray-800">Admin</option>
                    <option value="senior_technician" className="bg-gray-800">Senior Technician</option>
                    <option value="junior_technician" className="bg-gray-800">Junior Technician</option>
                    <option value="client" className="bg-gray-800">Client</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Table */}
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-white/5">
                  <tr>
                    <th className="px-6 py-4 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">User</th>
                    <th className="px-6 py-4 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">Role</th>
                    <th className="px-6 py-4 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">Status</th>
                    <th className="px-6 py-4 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">Joined</th>
                    <th className="px-6 py-4 text-right text-xs font-medium text-gray-400 uppercase tracking-wider">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/10">
                  {paginatedUsers.map((user) => (
                    <tr key={user.id} className="hover:bg-white/5 transition-colors">
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center">
                          <div className="h-10 w-10 rounded-full bg-gradient-to-r from-violet-500 to-pink-500 flex items-center justify-center">
                            <span className="text-white font-semibold text-sm">{user.name.split(' ').map(n => n[0]).join('')}</span>
                          </div>
                          <div className="ml-4">
                            <div className="text-sm font-medium text-white">{user.name}</div>
                            <div className="text-sm text-gray-400">{user.email}</div>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className={`px-3 py-1 rounded-full text-xs font-medium text-white ${roleColors[user.role]}`}>
                          {roleLabels[user.role]}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className={`px-3 py-1 rounded-full text-xs font-medium border ${statusColors[user.status]}`}>
                          {user.status.charAt(0).toUpperCase() + user.status.slice(1)}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-400">
                        {user.createdAt}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                        <div className="flex items-center justify-end gap-2">
                          <button
                            onClick={() => openEditModal(user)}
                            className="p-2 rounded-lg bg-blue-500/20 text-blue-400 hover:bg-blue-500/30 transition-colors"
                            title="Edit"
                          >
                            <PencilSquareIcon className="h-4 w-4" />
                          </button>
                          <button
                            onClick={() => openDeleteModal(user)}
                            className="p-2 rounded-lg bg-red-500/20 text-red-400 hover:bg-red-500/30 transition-colors"
                            title="Delete"
                          >
                            <TrashIcon className="h-4 w-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Pagination */}
            {totalPages > 1 && (
              <div className="px-6 py-4 border-t border-white/10 flex items-center justify-between">
                <div className="text-sm text-gray-400">
                  Showing {((currentPage - 1) * itemsPerPage) + 1} to {Math.min(currentPage * itemsPerPage, filteredUsers.length)} of {filteredUsers.length} users
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
                    disabled={currentPage === 1}
                    className="px-3 py-1 rounded-lg bg-white/5 text-white hover:bg-white/10 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
                  >
                    Previous
                  </button>
                  {Array.from({ length: totalPages }, (_, i) => i + 1).map(page => (
                    <button
                      key={page}
                      onClick={() => setCurrentPage(page)}
                      className={`px-3 py-1 rounded-lg transition-all ${currentPage === page ? 'bg-violet-500 text-white' : 'bg-white/5 text-white hover:bg-white/10'}`}
                    >
                      {page}
                    </button>
                  ))}
                  <button
                    onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
                    disabled={currentPage === totalPages}
                    className="px-3 py-1 rounded-lg bg-white/5 text-white hover:bg-white/10 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
                  >
                    Next
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Add User Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" onClick={() => setShowAddModal(false)} />
          <div className="relative bg-gray-800 rounded-2xl border border-white/10 p-6 w-full max-w-md animate-fade-in shadow-2xl">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-semibold text-white">Add New User</h3>
              <button onClick={() => setShowAddModal(false)} className="p-2 rounded-lg hover:bg-white/10 transition-colors">
                <XMarkIcon className="h-5 w-5 text-gray-400" />
              </button>
            </div>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Full Name</label>
                <input
                  type="text"
                  value={newUser.name}
                  onChange={(e) => setNewUser({ ...newUser, name: e.target.value })}
                  className="w-full px-4 py-2 bg-white/5 border border-white/10 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-violet-500 focus:ring-1 focus:ring-violet-500"
                  placeholder="Enter full name"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Email Address</label>
                <input
                  type="email"
                  value={newUser.email}
                  onChange={(e) => setNewUser({ ...newUser, email: e.target.value })}
                  className="w-full px-4 py-2 bg-white/5 border border-white/10 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-violet-500 focus:ring-1 focus:ring-violet-500"
                  placeholder="Enter email address"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Role</label>
                <select
                  value={newUser.role}
                  onChange={(e) => setNewUser({ ...newUser, role: e.target.value })}
                  className="w-full px-4 py-2 bg-white/5 border border-white/10 rounded-lg text-white focus:outline-none focus:border-violet-500 focus:ring-1 focus:ring-violet-500"
                >
                  <option value="admin" className="bg-gray-800">Admin</option>
                  <option value="senior_technician" className="bg-gray-800">Senior Technician</option>
                  <option value="junior_technician" className="bg-gray-800">Junior Technician</option>
                  <option value="client" className="bg-gray-800">Client</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Status</label>
                <select
                  value={newUser.status}
                  onChange={(e) => setNewUser({ ...newUser, status: e.target.value })}
                  className="w-full px-4 py-2 bg-white/5 border border-white/10 rounded-lg text-white focus:outline-none focus:border-violet-500 focus:ring-1 focus:ring-violet-500"
                >
                  <option value="active" className="bg-gray-800">Active</option>
                  <option value="inactive" className="bg-gray-800">Inactive</option>
                  <option value="pending" className="bg-gray-800">Pending</option>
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
                onClick={handleAddUser}
                disabled={!newUser.name || !newUser.email}
                className="flex-1 bg-gradient-to-r from-violet-500 to-pink-500 text-white font-semibold px-4 py-2 rounded-lg hover:shadow-lg hover:shadow-pink-500/30 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Add User
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* Edit User Modal */}
      {showEditModal && selectedUser && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" onClick={() => setShowEditModal(false)} />
          <div className="relative bg-gray-800 rounded-2xl border border-white/10 p-6 w-full max-w-md animate-fade-in shadow-2xl">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-semibold text-white">Edit User</h3>
              <button onClick={() => setShowEditModal(false)} className="p-2 rounded-lg hover:bg-white/10 transition-colors">
                <XMarkIcon className="h-5 w-5 text-gray-400" />
              </button>
            </div>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Full Name</label>
                <input
                  type="text"
                  value={selectedUser.name}
                  onChange={(e) => setSelectedUser({ ...selectedUser, name: e.target.value })}
                  className="w-full px-4 py-2 bg-white/5 border border-white/10 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-violet-500 focus:ring-1 focus:ring-violet-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Email Address</label>
                <input
                  type="email"
                  value={selectedUser.email}
                  onChange={(e) => setSelectedUser({ ...selectedUser, email: e.target.value })}
                  className="w-full px-4 py-2 bg-white/5 border border-white/10 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-violet-500 focus:ring-1 focus:ring-violet-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Role</label>
                <select
                  value={selectedUser.role}
                  onChange={(e) => setSelectedUser({ ...selectedUser, role: e.target.value })}
                  className="w-full px-4 py-2 bg-white/5 border border-white/10 rounded-lg text-white focus:outline-none focus:border-violet-500 focus:ring-1 focus:ring-violet-500"
                >
                  <option value="admin" className="bg-gray-800">Admin</option>
                  <option value="senior_technician" className="bg-gray-800">Senior Technician</option>
                  <option value="junior_technician" className="bg-gray-800">Junior Technician</option>
                  <option value="client" className="bg-gray-800">Client</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Status</label>
                <select
                  value={selectedUser.status}
                  onChange={(e) => setSelectedUser({ ...selectedUser, status: e.target.value })}
                  className="w-full px-4 py-2 bg-white/5 border border-white/10 rounded-lg text-white focus:outline-none focus:border-violet-500 focus:ring-1 focus:ring-violet-500"
                >
                  <option value="active" className="bg-gray-800">Active</option>
                  <option value="inactive" className="bg-gray-800">Inactive</option>
                  <option value="pending" className="bg-gray-800">Pending</option>
                </select>
              </div>
            </div>
            <div className="flex gap-3 mt-6">
              <Button
                onClick={() => setShowEditModal(false)}
                className="flex-1 border border-white/20 text-white px-4 py-2 rounded-lg hover:bg-white/10 transition-all"
              >
                Cancel
              </Button>
              <Button
                onClick={handleEditUser}
                className="flex-1 bg-gradient-to-r from-blue-500 to-cyan-500 text-white font-semibold px-4 py-2 rounded-lg hover:shadow-lg hover:shadow-cyan-500/30 transition-all"
              >
                Save Changes
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {showDeleteModal && selectedUser && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" onClick={() => setShowDeleteModal(false)} />
          <div className="relative bg-gray-800 rounded-2xl border border-white/10 p-6 w-full max-w-md animate-fade-in shadow-2xl">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-semibold text-white">Delete User</h3>
              <button onClick={() => setShowDeleteModal(false)} className="p-2 rounded-lg hover:bg-white/10 transition-colors">
                <XMarkIcon className="h-5 w-5 text-gray-400" />
              </button>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-red-500/20 flex items-center justify-center">
                <TrashIcon className="h-8 w-8 text-red-400" />
              </div>
              <p className="text-gray-300 mb-2">Are you sure you want to delete</p>
              <p className="text-white font-semibold text-lg">{selectedUser.name}</p>
              <p className="text-gray-400 text-sm mt-2">This action cannot be undone.</p>
            </div>
            <div className="flex gap-3 mt-6">
              <Button
                onClick={() => setShowDeleteModal(false)}
                className="flex-1 border border-white/20 text-white px-4 py-2 rounded-lg hover:bg-white/10 transition-all"
              >
                Cancel
              </Button>
              <Button
                onClick={handleDeleteUser}
                className="flex-1 bg-red-500 text-white font-semibold px-4 py-2 rounded-lg hover:bg-red-600 transition-all"
              >
                Delete User
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default UserRoleManagement;
