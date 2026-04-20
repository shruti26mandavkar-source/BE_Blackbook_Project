import React, { useState } from 'react';
import i18n from '../i18n/i18n.js';
import { useSimpleApp } from '../context/SimpleAppContext';
import {
  UserCircleIcon,
  AcademicCapIcon,
  StarIcon,
  PencilSquareIcon,
  PlusIcon,
  XMarkIcon,
  BriefcaseIcon,
  MapPinIcon,
  ClockIcon,
  BookOpenIcon,
  UsersIcon,
  Cog6ToothIcon,
  ChartBarIcon,
  TrophyIcon
} from '@heroicons/react/24/outline';

const Profile = () => {
  const t = (key) => i18n.t(key);
  const { user, setUser, addNotification } = useSimpleApp();
  
  const [isEditing, setIsEditing] = useState(false);
  const [activeTab, setActiveTab] = useState('profile');
  const [newSkill, setNewSkill] = useState('');

  const [formData, setFormData] = useState({
    name: user?.name || 'Shruti',
    email: user?.email || 'shruti.it@apsit.edu.in',
    phone: '+91 98765 43210',
    department: user?.department || 'Field Operations',
    location: 'Thane, Maharashtra',
    expertise: user?.role === 'experienced_technician' ? ['Hyperledger Fabric', 'AWS DevOps', 'ML Ops', 'Field Diagnostics', 'AR/VR Integration', 'Enterprise Blockchain', 'Predictive Maintenance'] : ['Cloud Infrastructure', 'React.js', 'Docker', 'Kubernetes'],
    bio: user?.role === 'experienced_technician' ? 'Seasoned Lead Technician with 8+ years in industrial field service, AI-driven diagnostics, blockchain supply chain, mentoring 20+ juniors, 98% resolution rate on critical escalations.' : 'Junior Technician & IT Student at APSIT. Currently focused on mastering microservices and enterprise blockchain under senior mentorship.',
    joinDate: '2026-01-10',
    employeeId: 'FW-JR-2026-042',
  });

  // Role-specific suggestions for experienced technician
  const isExperiencedTech = user?.role === 'experienced_technician';
  const skillSuggestions = isExperiencedTech ? [
    'Enterprise Architecture', 'Predictive Analytics', 'Digital Twin Simulation', 'Multi-Site Deployment', 'Zero-Trust Security', 'Edge Computing'
  ] : [
    'Hyperledger Fabric', 'AWS Management', 'Node.js', 
    'Network Troubleshooting', 'API Integration', 'Linux Administration'
  ];

  const handleAddSkill = (skill) => {
    const skillToAdd = skill || newSkill;
    if (skillToAdd && !formData.expertise.includes(skillToAdd)) {
      setFormData({
        ...formData,
        expertise: [...formData.expertise, skillToAdd]
      });
      setNewSkill('');
    }
  };

  const handleRemoveSkill = (skillToRemove) => {
    setFormData({
      ...formData,
      expertise: formData.expertise.filter(skill => skill !== skillToRemove)
    });
  };

  const handleSave = () => {
    setUser(formData);
    setIsEditing(false);
    addNotification({
      type: 'success',
      title: 'Profile Updated',
      message: 'Your technician skill-set has been successfully updated.',
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-black text-white pb-12">
      {/* Header Section (Same as before) */}
      <div className="relative overflow-hidden bg-gradient-to-r from-cyan-600 via-blue-600 to-indigo-600 py-16">
        <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row items-center gap-8 relative z-10">
          <div className="w-32 h-32 rounded-2xl bg-white/10 backdrop-blur-md border border-white/30 flex items-center justify-center text-5xl font-bold">
            {formData.name.substring(0, 2).toUpperCase()}
          </div>
          <div className="flex-1 text-center md:text-left">
            <h1 className="text-4xl font-bold">{formData.name}</h1>
            <p className="text-blue-100">{user?.role === 'experienced_technician' ? 'Lead Field Technician Expert' : 'Junior Technician Apprentice'}</p>
          </div>
          <button 
            onClick={() => setIsEditing(!isEditing)}
            className="px-6 py-3 bg-white/10 backdrop-blur-md border border-white/20 rounded-xl flex items-center gap-2 hover:bg-white/20 transition-all"
          >
            <PencilSquareIcon className="h-5 w-5" />
            {isEditing ? 'Cancel' : 'Edit Profile'}
          </button>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 -mt-8 relative z-20">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            
            {/* Bio Section */}
            <div className="bg-gray-800/50 backdrop-blur-md border border-white/10 rounded-2xl p-6">
              <h3 className="text-xl font-semibold mb-4 flex items-center gap-2">
                <BookOpenIcon className="h-6 w-6 text-blue-400" /> Bio
              </h3>
              {isEditing ? (
                <textarea 
                  value={formData.bio}
                  onChange={(e) => setFormData({...formData, bio: e.target.value})}
                  className="w-full bg-white/5 border border-white/10 rounded-xl p-3 focus:ring-2 focus:ring-blue-500 outline-none"
                  rows={3}
                />
              ) : (
                <p className="text-gray-300">{formData.bio}</p>
              )}
            </div>

            {/* ENHANCED SKILLS SECTION */}
            <div className="bg-gray-800/50 backdrop-blur-md border border-white/10 rounded-2xl p-6">
              <h3 className="text-xl font-semibold mb-4 flex items-center gap-2">
                <StarIcon className="h-6 w-6 text-yellow-400" /> Technical Skills & Expertise ({isExperiencedTech ? 'Expert Level' : 'Developing'})
              </h3>
              
              {/* Performance Metrics for Experienced Tech */}
              {isExperiencedTech && (
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6 p-4 bg-gradient-to-r from-green-500/10 to-blue-500/10 rounded-xl border border-green-500/20">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-green-400">1,247</div>
                    <div className="text-xs text-gray-400 uppercase tracking-wider">Cases Handled</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-emerald-400">98.7%</div>
                    <div className="text-xs text-gray-400 uppercase tracking-wider">Success Rate</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-blue-400">2.3 hrs</div>
                    <div className="text-xs text-gray-400 uppercase tracking-wider">Avg Response</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-purple-400">27</div>
                    <div className="text-xs text-gray-400 uppercase tracking-wider">Juniors Mentored</div>
                  </div>
                </div>
              )}

              <div className="flex flex-wrap gap-2 mb-6">
                {formData.expertise.map((skill) => (
                  <span key={skill} className="flex items-center gap-2 px-4 py-2 bg-blue-500/20 border border-blue-500/40 text-blue-300 rounded-full text-sm">
                    {skill}
                    {isEditing && (
                      <button onClick={() => handleRemoveSkill(skill)} className="hover:text-red-400">
                        <XMarkIcon className="h-4 w-4" />
                      </button>
                    )}
                  </span>
                ))}
              </div>

              {isEditing && (
                <div className="space-y-4 animate-fade-in">
                  <div className="flex gap-2">
                    <input 
                      type="text"
                      placeholder="Add a custom skill..."
                      value={newSkill}
                      onChange={(e) => setNewSkill(e.target.value)}
                      className="flex-1 bg-white/5 border border-white/10 rounded-xl px-4 py-2 outline-none focus:ring-2 focus:ring-blue-500"
                    />
                    <button 
                      onClick={() => handleAddSkill()}
                      className="p-2 bg-blue-500 rounded-xl hover:bg-blue-600"
                    >
                      <PlusIcon className="h-6 w-6" />
                    </button>
                  </div>
                  
                  <div>
                    <p className="text-xs text-gray-500 mb-2">Suggested for Technicians:</p>
                    <div className="flex flex-wrap gap-2">
                      {skillSuggestions.map(suggestion => (
                        <button
                          key={suggestion}
                          onClick={() => handleAddSkill(suggestion)}
                          className="text-xs px-3 py-1 bg-white/5 border border-white/10 rounded-lg hover:bg-white/10"
                        >
                          + {suggestion}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>

            {isEditing && (
              <div className="flex justify-end gap-4">
                <button onClick={handleSave} className="px-10 py-3 bg-blue-500 hover:bg-blue-600 rounded-xl font-bold shadow-lg shadow-blue-500/20">
                  Update Technical Profile
                </button>
              </div>
            )}
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Tabs for Profile */}
            <div className="bg-gray-800/50 border border-white/10 rounded-2xl p-4">
              <div className="flex -space-x-px">
                {['profile', 'performance', 'team'].map((tab) => (
                  <button
                    key={tab}
                    onClick={() => setActiveTab(tab)}
                    className={`px-4 py-2 font-medium rounded-l-lg ${activeTab === tab ? 'bg-blue-500 text-white shadow-sm' : 'text-gray-400 hover:text-white hover:bg-white/5'}`}
                  >
                    {tab.charAt(0).toUpperCase() + tab.slice(1)}
                  </button>
                ))}
              </div>
            </div>

            <div className="bg-gray-800/50 border border-white/10 rounded-2xl p-6">
              <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                <UsersIcon className="h-5 w-5 text-purple-400" /> {isExperiencedTech ? 'Junior Mentees' : 'Master Mentor'}
              </h3>
              <div className="grid gap-3 mt-4">
                {isExperiencedTech ? (
                  <>
                    <div className="flex items-center gap-3 p-3 bg-indigo-500/20 rounded-xl">
                      <div className="w-10 h-10 bg-indigo-400 rounded-lg flex items-center justify-center text-xs font-bold text-black">SK</div>
                      <div>
                        <p className="font-medium text-sm">S. Kumar</p>
                        <p className="text-xs text-gray-400">Junior Tech</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3 p-3 bg-emerald-500/20 rounded-xl">
                      <div className="w-10 h-10 bg-emerald-400 rounded-lg flex items-center justify-center text-xs font-bold text-black">RK</div>
                      <div>
                        <p className="font-medium text-sm">R. Khan</p>
                        <p className="text-xs text-gray-400">Apprentice</p>
                      </div>
                    </div>
                  </>
                ) : (
                  <div className="flex items-center gap-4 p-4 bg-white/5 rounded-2xl">
                    <div className="w-12 h-12 bg-gradient-to-tr from-indigo-500 to-purple-500 rounded-full flex items-center justify-center font-bold">EK</div>
                    <div>
                      <p className="font-medium">E. Kulkarni</p>
                      <p className="text-xs text-gray-400">Sr. Solutions Architect</p>
                    </div>
                  </div>
                )}
              </div>
            </div>
            
            {/* Certifications Section */}
            {isExperiencedTech && (
              <div className="bg-gray-800/50 border border-white/10 rounded-2xl p-6">
                <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                  <AcademicCapIcon className="h-5 w-5 text-orange-400" /> Certifications
                </h3>
                <div className="flex flex-wrap gap-2">
                  <span className="px-3 py-1 bg-orange-500/20 border border-orange-500/40 text-orange-300 rounded-lg text-xs">AWS Certified Architect</span>
                  <span className="px-3 py-1 bg-blue-500/20 border border-blue-500/40 text-blue-300 rounded-lg text-xs">Cisco CCNP</span>
                  <span className="px-3 py-1 bg-green-500/20 border border-green-500/40 text-green-300 rounded-lg text-xs">Hyperledger Certified</span>
                  <span className="px-3 py-1 bg-purple-500/20 border border-purple-500/40 text-purple-300 rounded-lg text-xs">AI/ML Specialist</span>
                </div>
              </div>
            )}
          </div>
          
          {/* Sidebar ends */}
        </div>
      </div>
    </div>
  );
};

export default Profile;