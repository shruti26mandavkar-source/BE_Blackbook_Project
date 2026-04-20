import React, { useState, useEffect } from 'react';
import { NavLink } from 'react-router-dom';
import { getAllowedPages, getRoleDisplayName } from '../utils/rolePermissions';
import { useLanguage } from '../context/LanguageContext';
import {
  HomeIcon,
  DocumentTextIcon,
  LifebuoyIcon,
  ChatBubbleLeftRightIcon,
  WrenchScrewdriverIcon,
  UserIcon,
  CogIcon,
  ChartPieIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  SparklesIcon,
  ChatBubbleBottomCenterTextIcon,
  AcademicCapIcon,
  BellIcon,
  ExclamationTriangleIcon,
  TruckIcon,
  CheckCircleIcon,
  DocumentArrowUpIcon,
  UserGroupIcon,
  CheckBadgeIcon,
  ChartBarIcon,
  DocumentChartBarIcon,
  BellAlertIcon,
} from '@heroicons/react/24/outline';

const Sidebar = ({ userRole }) => {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const { language, translate } = useLanguage();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const allNavigation = [
    { name: translate('dashboard', language) || 'Dashboard', href: '/dashboard', icon: HomeIcon, key: 'dashboard' },
    { name: translate('assignedTasks', language) || 'Assigned Tasks', href: '/assigned-tasks', icon: CheckCircleIcon, key: 'assignedTasks' },
    { name: translate('trainingLearning', language) || 'Training & Learning', href: '/training-learning', icon: AcademicCapIcon, key: 'trainingLearning' },
    { name: translate('uploadWorkReport', language) || 'Upload Work Report', href: '/upload-report', icon: DocumentArrowUpIcon, key: 'uploadWorkReport' },
    { name: translate('expertDashboard', language) || 'Expert Dashboard', href: '/expert-dashboard', icon: UserGroupIcon, key: 'expertDashboard' },
    { name: translate('knowledgeCapture', language) || 'Knowledge Capture', href: '/knowledge-capture', icon: DocumentTextIcon, key: 'knowledgeCapture' },
    { name: translate('validateSolutions', language) || 'Validate Solutions', href: '/validate-solutions', icon: CheckBadgeIcon, key: 'validateSolutions' },
    { name: translate('assignTraining', language) || 'Assign Training', href: '/assign-training', icon: AcademicCapIcon, key: 'assignTraining' },
    { name: translate('performanceMonitor', language) || 'Performance Monitor', href: '/performance-monitoring', icon: ChartBarIcon, key: 'performanceMonitor' },
    { name: translate('reportsInsights', language) || 'Reports & Insights', href: '/reports-insights', icon: DocumentChartBarIcon, key: 'reportsInsights' },
    { name: translate('raiseIssue', language) || 'Raise Issue', href: '/raise-issue', icon: ExclamationTriangleIcon, key: 'raiseIssue' },
    { name: translate('serviceTracking', language) || 'Service Tracking', href: '/service-tracking', icon: TruckIcon, key: 'serviceTracking' },
    { name: translate('knowledgeContribution', language) || 'Knowledge Contribution', href: '/knowledge-contribution', icon: DocumentTextIcon, key: 'knowledgeContribution' },
    { name: translate('knowledgeSearch', language) || 'Knowledge Search', href: '/knowledge-search', icon: SparklesIcon, key: 'knowledgeSearch' },
    { name: translate('immediateHelp', language) || 'Immediate Help', href: '/immediate-help', icon: LifebuoyIcon, key: 'immediateHelp' },
    { name: translate('realTimeAssistance', language) || 'Real-Time Assistance', href: '/real-time-assistance', icon: LifebuoyIcon, key: 'realTimeAssistance' },
    { name: translate('aiChatbot', language) || 'AI Chatbot', href: '/chatbot', icon: ChatBubbleLeftRightIcon, key: 'aiChatbot' },
    { name: translate('homeServices', language) || 'Home Services', href: '/home-services', icon: WrenchScrewdriverIcon, key: 'homeServices' },
    { name: translate('domainPreferences', language) || 'Domain Preferences', href: '/domain-preferences', icon: CogIcon, key: 'domainPreferences' },
    { name: translate('taskMonitoring', language) || 'Task Monitoring', href: '/task-monitoring', icon: ChartPieIcon, key: 'taskMonitoring' },
    { name: translate('feedback', language) || 'Feedback', href: '/feedback', icon: ChatBubbleBottomCenterTextIcon, key: 'feedback' },
    { name: translate('quizAssessment', language) || 'Quiz & Assessment', href: '/quiz-assessment', icon: AcademicCapIcon, key: 'quizAssessment' },
    { name: translate('notifications', language) || 'Notifications', href: '/notifications', icon: BellIcon, key: 'notifications' },
    { name: translate('profile', language) || 'Profile', href: '/profile', icon: UserIcon, key: 'profile' },
    { name: translate('emergencyAssistance', language) || 'Emergency Assistance', href: '/emergency-assistance', icon: BellAlertIcon, key: 'emergencyAssistance' },
    { name: translate('technicianPerformance', language) || 'Technician Performance', href: '/technician-performance', icon: ChartBarIcon, key: 'technicianPerformance' },
    { name: translate('userRoleManagement', language) || 'User & Role Management', href: '/admin/user-role-management', icon: UserGroupIcon, key: 'userRoleManagement' },
    { name: translate('knowledgeBaseControl', language) || 'Knowledge Base Control', href: '/admin/knowledge-base-control', icon: CheckCircleIcon, key: 'knowledgeBaseControl' },
    { name: translate('systemMonitoring', language) || 'System Monitoring', href: '/admin/system-monitoring', icon: ChartBarIcon, key: 'systemMonitoring' },
    { name: translate('reportAnalytics', language) || 'Report & Analytics', href: '/admin/reports-analytics', icon: ChartPieIcon, key: 'reportAnalytics' },
    { name: translate('emergencyEscalation', language) || 'Emergency & Escalation', href: '/admin/emergency-escalation-control', icon: BellAlertIcon, key: 'emergencyEscalation' },
  ];

  // Translation mapping for sidebar
  const getTranslationKey = (href) => {
    const mapping = {
      '/dashboard': 'dashboard',
      '/assigned-tasks': 'assignedTasks',
      '/training-learning': 'trainingLearning',
      '/upload-report': 'uploadWorkReport',
      '/expert-dashboard': 'expertDashboard',
      '/knowledge-capture': 'knowledgeCapture',
      '/validate-solutions': 'validateSolutions',
      '/assign-training': 'assignTraining',
      '/performance-monitoring': 'performanceMonitor',
      '/reports-insights': 'reportsInsights',
      '/raise-issue': 'raiseIssue',
      '/service-tracking': 'serviceTracking',
      '/knowledge-contribution': 'knowledgeContribution',
      '/knowledge-search': 'knowledgeSearch',
      '/immediate-help': 'immediateHelp',
      '/real-time-assistance': 'realTimeAssistance',
      '/chatbot': 'aiChatbot',
      '/home-services': 'homeServices',
      '/domain-preferences': 'domainPreferences',
      '/task-monitoring': 'taskMonitoring',
      '/feedback': 'feedback',
      '/quiz-assessment': 'quizAssessment',
      '/notifications': 'notifications',
      '/profile': 'profile',
      '/emergency-assistance': 'emergencyAssistance',
      '/technician-performance': 'technicianPerformance',
      '/admin/user-role-management': 'userRoleManagement',
      '/admin/knowledge-base-control': 'knowledgeBaseControl',
      '/admin/system-monitoring': 'systemMonitoring',
      '/admin/reports-analytics': 'reportAnalytics',
      '/admin/emergency-escalation-control': 'emergencyEscalation',
    };
    return mapping[href] || href;
  };

  const allowedPages = getAllowedPages(userRole);
  const navigation = allNavigation.filter((item) => allowedPages.includes(item.href));

  // Get dynamic translations based on current language
  const getNavName = (item) => {
    const key = getTranslationKey(item.href);
    return translate(key) || item.name;
  };

  if (!mounted) return null;

  return (
    <div
      className={`glass border-r border-white/30 h-full transition-all duration-300 ${isCollapsed ? 'w-16' : 'w-64'}`}
    >
      <div className="flex flex-col h-full">
        <div className="flex-1 flex flex-col pt-5 pb-4 overflow-y-auto">
          {/* Logo */}
          <div className={`flex-shrink-0 flex items-center px-4 mb-8 ${isCollapsed ? 'justify-center' : ''}`}>
            <div className="h-8 w-8 bg-gradient-to-r from-violet-500 to-mint-500 rounded-md flex items-center justify-center mr-3 shadow-lg">
              <span className="text-white font-bold text-sm">FW</span>
            </div>
            {!isCollapsed && <h1 className="text-xl font-semibold text-white">{translate('fieldWisdom', language)}</h1>}
          </div>

          {/* Collapse Toggle */}
          <div className="px-4 mb-4">
            <button
              onClick={() => setIsCollapsed(!isCollapsed)}
              className="w-full flex items-center justify-center p-2 rounded-md hover:bg-white/10 transition-colors"
            >
              {isCollapsed ? (
                <ChevronRightIcon className="h-5 w-5 text-white" />
              ) : (
                <ChevronLeftIcon className="h-5 w-5 text-white" />
              )}
            </button>
          </div>

          <nav className="mt-4 flex-1 px-4 space-y-2">
            {navigation.map((item) => (
              <NavLink
                key={item.href}
                to={item.href}
                className={({ isActive }) =>
                  `nav-link ${isActive ? 'bg-gradient-to-r from-violet-500 to-mint-500 text-white' : 'text-white'} ${isCollapsed ? 'justify-center px-2' : ''} rounded-lg flex items-center px-3 py-2 transition-colors duration-300`
                }
                title={isCollapsed ? getNavName(item) : ''}
              >
                <item.icon className={`h-5 w-5 flex-shrink-0 ${isCollapsed ? '' : 'mr-3'}`} aria-hidden="true" />
                {!isCollapsed && getNavName(item)}
              </NavLink>
            ))}
          </nav>
        </div>

        <div className="flex-shrink-0 flex flex-col border-t border-white/30 p-4 space-y-4">
          <div className={`flex items-center w-full ${isCollapsed ? 'justify-center' : ''}`}>
            <div className="w-10 h-10 rounded-full bg-gradient-to-r from-violet-500 to-mint-500 p-1 mr-3 shadow-lg">
              <div className="w-full h-full rounded-full bg-white flex items-center justify-center text-gray-800 font-semibold">
                {userRole ? userRole.charAt(0).toUpperCase() : 'U'}
              </div>
            </div>
            {!isCollapsed && (
              <div className="flex-1 min-w-0">
                <p className="text-sm font-semibold text-white truncate">{getRoleDisplayName(userRole)}</p>
                <p className="text-xs text-white truncate">{translate('fieldWisdom', language)}</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
