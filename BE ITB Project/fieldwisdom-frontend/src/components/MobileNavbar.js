import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { getAllowedPages, getRoleDisplayName } from '../utils/rolePermissions';
import {
  HomeIcon,
  DocumentTextIcon,
  CpuChipIcon,
  LifebuoyIcon,
  ChartBarIcon,
  ChatBubbleLeftRightIcon,
  WrenchScrewdriverIcon,
  AcademicCapIcon,
  UserIcon,
  Bars3Icon,
  XMarkIcon,
  ExclamationTriangleIcon,
  TruckIcon,
  CheckCircleIcon,
  DocumentArrowUpIcon,
  UserGroupIcon,
  CheckBadgeIcon,
  LightBulbIcon,
  DocumentChartBarIcon,
} from '@heroicons/react/24/outline';

const MobileNavbar = ({ userRole, setIsLoggedIn }) => {
  const [isOpen, setIsOpen] = useState(false);

  const allNavigation = [
    { name: 'Dashboard', href: '/', icon: HomeIcon },
    { name: 'Assigned Tasks', href: '/assigned-tasks', icon: CheckCircleIcon },
    { name: 'Training & Learning', href: '/training-learning', icon: AcademicCapIcon },
    { name: 'Upload Work Report', href: '/upload-report', icon: DocumentArrowUpIcon },
    { name: 'Expert Dashboard', href: '/expert-dashboard', icon: UserGroupIcon },
    { name: 'Knowledge Capture', href: '/knowledge-capture-wizard', icon: LightBulbIcon },
    { name: 'Validate Solutions', href: '/validate-solutions', icon: CheckBadgeIcon },
    { name: 'Assign Training', href: '/assign-training', icon: AcademicCapIcon },
    { name: 'Performance Monitor', href: '/performance-monitoring', icon: ChartBarIcon },
    { name: 'Reports & Insights', href: '/reports-insights', icon: DocumentChartBarIcon },
    { name: 'Raise Issue', href: '/raise-issue', icon: ExclamationTriangleIcon },
    { name: 'Service Tracking', href: '/service-tracking', icon: TruckIcon },
    {
      name: 'Knowledge Wizard',
      href: '/knowledge-wizard',
      icon: DocumentTextIcon,
    },
    { name: 'Digital Twin', href: '/digital-twin', icon: CpuChipIcon },
    {
      name: 'Real-Time Assistance',
      href: '/real-time-assistance',
      icon: LifebuoyIcon,
    },
    { name: 'Analytics', href: '/analytics', icon: ChartBarIcon },
    { name: 'AI Chatbot', href: '/chatbot', icon: ChatBubbleLeftRightIcon },
    {
      name: 'Home Services',
      href: '/home-services',
      icon: WrenchScrewdriverIcon,
    },
    { name: 'Training Portal', href: '/training', icon: AcademicCapIcon },
    { name: 'Profile', href: '/profile', icon: UserIcon },
  ];

  const allowedPages = getAllowedPages(userRole);
  const navigation = allNavigation.filter((item) => allowedPages.includes(item.href));

  return (
    <>
      {/* Mobile menu button */}
      <div className="lg:hidden fixed top-4 left-4 z-50">
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="p-2 rounded-md bg-white shadow-md text-gray-800 hover:text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          {isOpen ? <XMarkIcon className="h-6 w-6" /> : <Bars3Icon className="h-6 w-6" />}
        </button>
      </div>

      {/* Mobile menu overlay */}
      {isOpen && (
        <div
          className="lg:hidden fixed inset-0 z-40 bg-gray-600 bg-opacity-75 transition-opacity"
          onClick={() => setIsOpen(false)}
        >
          {/* Mobile menu panel */}
          <div className="fixed inset-y-0 left-0 flex max-w-xs w-full" onClick={(e) => e.stopPropagation()}>
            <div className="relative flex-1 flex flex-col w-full bg-white shadow-xl">
              <div className="flex-1 h-0 pt-5 pb-4 overflow-y-auto">
                {/* Logo */}
                <div className="flex-shrink-0 flex items-center px-4 mb-8">
                  <div className="h-8 w-8 bg-blue-500 rounded-md flex items-center justify-center mr-3">
                    <span className="text-white font-bold text-sm">FW</span>
                  </div>
                  <h1 className="text-xl font-semibold text-gray-800">FieldWisdom</h1>
                </div>

                {/* Navigation */}
                <nav className="mt-4 px-4 space-y-1">
                  {navigation.map((item) => (
                    <NavLink
                      key={item.name}
                      to={item.href}
                      onClick={() => setIsOpen(false)}
                      className={({ isActive }) =>
                        `group flex items-center px-3 py-3 text-base font-medium rounded-md transition-colors ${
                          isActive
                            ? 'bg-blue-50 text-blue-700 border-l-4 border-blue-700'
                            : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                        }`
                      }
                    >
                      <item.icon className="mr-4 h-6 w-6 flex-shrink-0" aria-hidden="true" />
                      {item.name}
                    </NavLink>
                  ))}
                </nav>
              </div>

              {/* User section */}
              <div className="flex-shrink-0 flex border-t border-gray-200 p-4">
                <div className="flex items-center w-full">
                  <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center mr-3">
                    <span className="text-blue-600 text-sm font-bold">
                      {userRole ? userRole.charAt(0).toUpperCase() : 'U'}
                    </span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-gray-800 truncate">{getRoleDisplayName(userRole)}</p>
                    <p className="text-xs text-gray-500 truncate">FieldWisdom</p>
                  </div>
                </div>
              </div>

              {/* Logout button */}
              <div className="p-4 border-t border-gray-200">
                <button
                  onClick={() => setIsLoggedIn(false)}
                  className="w-full flex items-center justify-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-red-600 hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500"
                >
                  Logout
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default MobileNavbar;
