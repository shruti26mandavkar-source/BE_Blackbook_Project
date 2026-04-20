import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  StarIcon,
  UserGroupIcon,
  DocumentTextIcon,
  LifebuoyIcon,
  ChartBarIcon,
  ChatBubbleLeftRightIcon,
  ArrowRightIcon,
  SparklesIcon,
  AcademicCapIcon,
} from '@heroicons/react/24/outline';
import Button from '../components/ui/Button';
import Sidebar from '../components/Sidebar';
import Navbar from '../components/Navbar';
import { useLanguage } from '../context/LanguageContext';

const Dashboard = ({ userRole, setIsLoggedIn }) => {
  const { language, translate } = useLanguage();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const features = [
    {
      name: translate('knowledgeContribution', language) || 'Knowledge Contribution',
      description: 'Add knowledge in multiple formats: text, images, PDFs',
      category: 'Contribution',
      icon: DocumentTextIcon,
      href: '/knowledge-contribution',
      gradient: 'from-violet-500 to-purple-600',
    },
    {
      name: translate('knowledgeSearch', language) || 'Knowledge Search',
      description: 'Search using voice, text, or image with AI semantic search',
      category: 'Search',
      icon: SparklesIcon,
      href: '/knowledge-search',
      gradient: 'from-blue-500 to-cyan-600',
    },
    {
      name: translate('realTimeAssistance', language) || 'Real-Time Assistance',
      description: translate('realTimeSupport', language) || 'AI-powered support system for field technicians',
      category: 'AI/ML',
      icon: LifebuoyIcon,
      href: '/real-time-assistance',
      gradient: 'from-pink-500 to-rose-600',
    },
    {
      name: translate('analytics', language) || 'Analytics & Reports',
      description: 'Grafana visualizations for usage, accuracy, and feedback',
      category: 'Analytics',
      icon: ChartBarIcon,
      href: '/analytics',
      gradient: 'from-green-500 to-teal-600',
    },
    {
      name: translate('aiChatbot', language) || 'Multilingual Chatbot',
      description: 'Voice/text support in regional languages',
      category: 'NLP',
      icon: ChatBubbleLeftRightIcon,
      href: '/chatbot',
      gradient: 'from-orange-500 to-amber-600',
    },
    {
      name: translate('feedback', language) || 'Feedback Loop',
      description: 'Rate solutions, add comments, view past queries',
      category: 'Feedback',
      icon: UserGroupIcon,
      href: '/feedback',
      gradient: 'from-indigo-500 to-blue-600',
    },
  ];

  const quickStats = [
    {
      label: translate('activeTechnicians', language) || 'Active Technicians',
      value: '1,234',
      icon: UserGroupIcon,
      change: '+12%',
      trend: 'up',
      gradient: 'from-violet-500 to-pink-500',
    },
    {
      label: translate('knowledgeCases', language) || 'Knowledge Cases',
      value: '8,567',
      icon: DocumentTextIcon,
      change: '+8%',
      trend: 'up',
      gradient: 'from-blue-500 to-cyan-500',
    },
    {
      label: translate('resolvedIssues', language) || 'Resolved Issues',
      value: '6,890',
      icon: LifebuoyIcon,
      change: '+15%',
      trend: 'up',
      gradient: 'from-green-500 to-teal-500',
    },
    {
      label: translate('trainingSessions', language) || 'Training Sessions',
      value: '2,345',
      icon: AcademicCapIcon,
      change: '+5%',
      trend: 'up',
      gradient: 'from-orange-500 to-amber-500',
    },
  ];

  if (!mounted) return null;

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-black">
      <Navbar setIsLoggedIn={setIsLoggedIn} userRole={userRole} />
      
      {/* Main Layout */}
      <div className="flex">
        {/* Sidebar */}
        <div className="fixed left-0 top-16 h-[calc(100vh-4rem)] w-64">
          <Sidebar userRole={userRole} />
        </div>

        {/* Main Content */}
        <div className="flex-1 ml-64 p-8 pt-24 space-y-8 animate-fade-in">
          {/* Hero Section */}
          <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-violet-600/20 via-purple-600/20 to-pink-600/20 backdrop-blur-md border border-white/10 p-8 animate-fade-in">
            {/* Background decoration */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-violet-500/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
            <div className="absolute bottom-0 left-0 w-48 h-48 bg-pink-500/10 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2" />
            
            <div className="relative z-10 max-w-4xl">
              <h1 className="text-4xl font-bold text-white mb-4 animate-slide-up">
                {translate('welcome', language)} to <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-400 to-pink-400">{translate('fieldWisdom', language)}</span>
              </h1>
              <p className="text-lg text-gray-300 mb-6">
                {translate('welcomeMessage', language)}
              </p>
              <div className="flex flex-wrap gap-4">
                <Link to="/knowledge-search">
                  <Button className="bg-gradient-to-r from-violet-500 to-pink-500 text-white font-semibold px-6 py-3 rounded-lg hover:shadow-lg hover:shadow-pink-500/30 transition-all duration-300 transform hover:scale-105">
                    {translate('getStarted', language)}
                  </Button>
                </Link>
                <Link to="/chatbot">
                  <Button className="border border-white/30 text-white px-6 py-3 rounded-lg hover:bg-white/10 transition-all duration-300">
                    {translate('learnMore', language)}
                  </Button>
                </Link>
              </div>
            </div>
          </div>

          {/* Quick Stats */}
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {quickStats?.map((stat, index) => (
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
                    <div className={`text-right ${stat.trend === 'up' ? 'text-green-400' : 'text-red-400'}`}>
                      <p className="text-sm font-semibold">{stat.change}</p>
                      <p className="text-xs text-gray-400">{translate('vsLastMonth', language)}</p>
                    </div>
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-white">{stat.value}</p>
                    <p className="text-sm text-gray-400 truncate">{stat.label}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Features Grid */}
          <div>
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-semibold text-white">{translate('yourFeatures', language)}</h2>
            </div>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {features?.map((feature, index) => (
                <Link
                  key={feature.name}
                  to={feature.href}
                  className="group relative overflow-hidden rounded-xl bg-white/5 backdrop-blur-md border border-white/10 p-6 hover:border-white/30 transition-all duration-300 animate-fade-in transform hover:-translate-y-2 hover:shadow-2xl"
                  style={{ animationDelay: `${index * 0.1 + 0.4}s` }}
                >
                  <div className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-br ${feature.gradient} opacity-10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 group-hover:opacity-20 transition-opacity`} />
                  
                  <div className="flex items-start justify-between relative z-10">
                    <div className="flex items-center">
                      <div className={`p-3 rounded-xl bg-gradient-to-br ${feature.gradient} shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                        <feature.icon className="h-6 w-6 text-white" />
                      </div>
                    </div>
                    <ArrowRightIcon className="h-5 w-5 text-gray-400 group-hover:text-white group-hover:translate-x-1 transition-all duration-300" />
                  </div>

                  <div className="mt-4 relative z-10">
                    <h3 className="text-lg font-semibold text-white group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-violet-400 group-hover:to-pink-400 transition-all duration-300">
                      {feature.name}
                    </h3>
                    <p className="text-sm text-gray-400 mt-2 leading-relaxed">{feature.description}</p>
                  </div>

                  <div className="mt-4 flex items-center justify-between text-xs text-gray-500">
                    <span className="px-2 py-1 rounded-full bg-white/10 text-gray-300">
                      {feature.category}
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>

          {/* User and Task Statistics Overview */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* User Statistics */}
            <div className="relative overflow-hidden rounded-xl bg-white/5 backdrop-blur-md border border-white/10 p-6 animate-fade-in" style={{ animationDelay: '0.8s' }}>
              <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-violet-500/20 to-pink-500/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
              <h3 className="text-xl font-semibold text-white mb-6 flex items-center">
                <UserGroupIcon className="h-6 w-6 mr-3 text-violet-400" />
                {translate('userStatistics', language)}
              </h3>
              <div className="space-y-4 relative z-10">
                <div className="flex justify-between items-center p-3 rounded-lg bg-white/5 hover:bg-white/10 transition-colors">
                  <span className="text-sm font-medium text-gray-300">{translate('totalUsers', language)}</span>
                  <span className="text-lg font-bold text-violet-400">2,847</span>
                </div>
                <div className="flex justify-between items-center p-3 rounded-lg bg-white/5 hover:bg-white/10 transition-colors">
                  <span className="text-sm font-medium text-gray-300">{translate('activeUsers', language)}</span>
                  <span className="text-lg font-bold text-green-400">1,923</span>
                </div>
                <div className="flex justify-between items-center p-3 rounded-lg bg-white/5 hover:bg-white/10 transition-colors">
                  <span className="text-sm font-medium text-gray-300">{translate('newRegistrations', language)}</span>
                  <span className="text-lg font-bold text-blue-400">156</span>
                </div>
                <div className="flex justify-between items-center p-3 rounded-lg bg-white/5 hover:bg-white/10 transition-colors">
                  <span className="text-sm font-medium text-gray-300">{translate('userRetention', language)}</span>
                  <span className="text-lg font-bold text-pink-400">94.2%</span>
                </div>
              </div>
            </div>

            {/* Task Statistics */}
            <div className="relative overflow-hidden rounded-xl bg-white/5 backdrop-blur-md border border-white/10 p-6 animate-fade-in" style={{ animationDelay: '1s' }}>
              <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-blue-500/20 to-cyan-500/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
              <h3 className="text-xl font-semibold text-white mb-6 flex items-center">
                <ChartBarIcon className="h-6 w-6 mr-3 text-blue-400" />
                {translate('taskStatistics', language)}
              </h3>
              <div className="space-y-4 relative z-10">
                <div className="flex justify-between items-center p-3 rounded-lg bg-white/5 hover:bg-white/10 transition-colors">
                  <span className="text-sm font-medium text-gray-300">{translate('totalTasks', language)}</span>
                  <span className="text-lg font-bold text-blue-400">12,456</span>
                </div>
                <div className="flex justify-between items-center p-3 rounded-lg bg-white/5 hover:bg-white/10 transition-colors">
                  <span className="text-sm font-medium text-gray-300">{translate('completedTasks', language)}</span>
                  <span className="text-lg font-bold text-green-400">10,892</span>
                </div>
                <div className="flex justify-between items-center p-3 rounded-lg bg-white/5 hover:bg-white/10 transition-colors">
                  <span className="text-sm font-medium text-gray-300">{translate('pendingTasks', language)}</span>
                  <span className="text-lg font-bold text-orange-400">1,564</span>
                </div>
                <div className="flex justify-between items-center p-3 rounded-lg bg-white/5 hover:bg-white/10 transition-colors">
                  <span className="text-sm font-medium text-gray-300">{translate('completionRate', language)}</span>
                  <span className="text-lg font-bold text-purple-400">87.4%</span>
                </div>
              </div>
            </div>
          </div>

          {/* Domain Preferences & Task Monitoring */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Domain Preferences Section */}
            <Link
              to="/domain-preferences"
              className="group relative overflow-hidden rounded-xl bg-white/5 backdrop-blur-md border border-white/10 p-6 hover:border-white/30 transition-all duration-300 animate-fade-in"
              style={{ animationDelay: '1.2s' }}
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-green-500/20 to-teal-500/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
              <h3 className="text-xl font-semibold text-white mb-4 flex items-center group-hover:scale-105 transition-transform">
                <StarIcon className="h-6 w-6 mr-3 text-green-400" />
                {translate('domainPreferencesLink', language)}
              </h3>
              <p className="text-sm text-gray-400 mb-4">
                {translate('manageYourPreferences', language)}
              </p>
              <div className="space-y-3">
                <div className="flex items-center justify-between p-3 rounded-lg bg-white/5">
                  <span className="text-sm font-medium text-gray-300">{translate('selectedDomains', language)}</span>
                  <span className="text-lg font-bold text-green-400">2</span>
                </div>
                <div className="flex items-center justify-between p-3 rounded-lg bg-white/5">
                  <span className="text-sm font-medium text-gray-300">{translate('activeSkills', language)}</span>
                  <span className="text-lg font-bold text-teal-400">5</span>
                </div>
              </div>
              <div className="mt-4 flex items-center text-violet-400 group-hover:text-violet-300">
                <span className="text-sm font-medium">{translate('managePreferences', language)}</span>
                <ArrowRightIcon className="h-4 w-4 ml-2 group-hover:translate-x-1 transition-transform" />
              </div>
            </Link>

            {/* Task Monitoring Section */}
            <Link
              to="/task-monitoring"
              className="group relative overflow-hidden rounded-xl bg-white/5 backdrop-blur-md border border-white/10 p-6 hover:border-white/30 transition-all duration-300 animate-fade-in"
              style={{ animationDelay: '1.4s' }}
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-orange-500/20 to-amber-500/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
              <h3 className="text-xl font-semibold text-white mb-4 flex items-center group-hover:scale-105 transition-transform">
                <ChartBarIcon className="h-6 w-6 mr-3 text-orange-400" />
                {translate('taskMonitoring', language)}
              </h3>
              <p className="text-sm text-gray-400 mb-4">
                {translate('viewDetails', language)}
              </p>
              <div className="space-y-3">
                <div className="flex items-center justify-between p-3 rounded-lg bg-white/5">
                  <span className="text-sm font-medium text-gray-300">{translate('completionRate', language)}</span>
                  <span className="text-lg font-bold text-orange-400">87.4%</span>
                </div>
                <div className="flex items-center justify-between p-3 rounded-lg bg-white/5">
                  <span className="text-sm font-medium text-gray-300">{translate('knowledgeArticles', language)}</span>
                  <span className="text-lg font-bold text-amber-400">2,890</span>
                </div>
              </div>
              <div className="mt-4 flex items-center text-orange-400 group-hover:text-orange-300">
                <span className="text-sm font-medium">{translate('viewAll', language)}</span>
                <ArrowRightIcon className="h-4 w-4 ml-2 group-hover:translate-x-1 transition-transform" />
              </div>
            </Link>
          </div>

          {/* Recent Activity */}
          <div className="relative overflow-hidden rounded-xl bg-white/5 backdrop-blur-md border border-white/10 p-6 animate-fade-in" style={{ animationDelay: '1.6s' }}>
            <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-indigo-500/20 to-blue-500/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
            <h3 className="text-xl font-semibold text-white mb-6">{translate('recentActivity', language)}</h3>
            <div className="space-y-4 relative z-10">
              <div className="flex items-center space-x-4 p-3 rounded-lg hover:bg-white/5 transition-colors duration-300">
                <div className="w-3 h-3 bg-green-400 rounded-full animate-pulse" />
                <p className="text-sm text-gray-300 flex-1">
                  <span className="font-medium text-white">{translate('knowledgeBase', language)}</span> {translate('updatedWithNew', language)}
                </p>
                <span className="text-xs text-gray-500">2 {translate('hoursAgo', language) || 'hours ago'}</span>
              </div>
              <div className="flex items-center space-x-4 p-3 rounded-lg hover:bg-white/5 transition-colors duration-300">
                <div className="w-3 h-3 bg-violet-400 rounded-full animate-pulse" />
                <p className="text-sm text-gray-300 flex-1">
                  <span className="font-medium text-white">AI Chatbot</span> {translate('deployedNewModel', language)}
                </p>
                <span className="text-xs text-gray-500">1 {translate('dayAgo', language) || 'day ago'}</span>
              </div>
              <div className="flex items-center space-x-4 p-3 rounded-lg hover:bg-white/5 transition-colors duration-300">
                <div className="w-3 h-3 bg-pink-400 rounded-full animate-pulse" />
                <p className="text-sm text-gray-300 flex-1">
                  <span className="font-medium text-white">{translate('trainingPortalLink', language)}</span> {translate('completedCertification', language)}
                </p>
                <span className="text-xs text-gray-500">3 {translate('daysAgo', language) || 'days ago'}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
