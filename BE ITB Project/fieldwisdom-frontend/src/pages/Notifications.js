import React, { useState, useEffect } from 'react';
import { Card, CardHeader, CardContent } from '../components/ui/Card';
import Button from '../components/ui/Button';

const Notifications = () => {
  const [notifications, setNotifications] = useState([]);
  const [filter, setFilter] = useState('all'); // all, unread, read
  const [selectedNotification, setSelectedNotification] = useState(null);

  // Mock notifications data
  const mockNotifications = [
    {
      id: 1,
      type: 'course',
      title: 'New Course Available',
      message: 'Advanced Electrical Troubleshooting course is now available in your training portal.',
      timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000), // 2 hours ago
      read: false,
      priority: 'high',
      actionUrl: '/training',
      actionText: 'View Course'
    },
    {
      id: 2,
      type: 'deadline',
      title: 'Certification Expiring Soon',
      message: 'Your Electrical Safety Certification expires in 7 days. Renew now to maintain compliance.',
      timestamp: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000), // 1 day ago
      read: false,
      priority: 'high',
      actionUrl: '/profile',
      actionText: 'Renew Now'
    },
    {
      id: 3,
      type: 'achievement',
      title: 'Achievement Unlocked!',
      message: 'Congratulations! You have completed 10 training modules. Earned "Dedicated Learner" badge.',
      timestamp: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000), // 3 days ago
      read: true,
      priority: 'medium',
      actionUrl: '/profile',
      actionText: 'View Badge'
    },
    {
      id: 4,
      type: 'system',
      title: 'System Maintenance',
      message: 'Scheduled maintenance will occur this weekend from 2 AM to 4 AM. Some features may be unavailable.',
      timestamp: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000), // 5 days ago
      read: true,
      priority: 'low',
      actionUrl: null,
      actionText: null
    },
    {
      id: 5,
      type: 'assessment',
      title: 'Assessment Results Available',
      message: 'Your HVAC Systems quiz results are ready. You scored 92% - Excellent work!',
      timestamp: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000), // 1 week ago
      read: true,
      priority: 'medium',
      actionUrl: '/quiz-assessment',
      actionText: 'View Results'
    },
    {
      id: 6,
      type: 'reminder',
      title: 'Weekly Training Reminder',
      message: 'Don\'t forget to complete your assigned training modules this week. 3 modules remaining.',
      timestamp: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000), // 10 days ago
      read: false,
      priority: 'medium',
      actionUrl: '/training',
      actionText: 'Start Training'
    }
  ];

  useEffect(() => {
    // In a real app, this would fetch from an API
    setNotifications(mockNotifications);
  }, []);

  const markAsRead = (id) => {
    setNotifications(prev =>
      prev.map(notification =>
        notification.id === id ? { ...notification, read: true } : notification
      )
    );
  };

  const markAllAsRead = () => {
    setNotifications(prev =>
      prev.map(notification => ({ ...notification, read: true }))
    );
  };

  const deleteNotification = (id) => {
    setNotifications(prev => prev.filter(notification => notification.id !== id));
    if (selectedNotification && selectedNotification.id === id) {
      setSelectedNotification(null);
    }
  };

  const getFilteredNotifications = () => {
    switch (filter) {
      case 'unread':
        return notifications.filter(n => !n.read);
      case 'read':
        return notifications.filter(n => n.read);
      default:
        return notifications;
    }
  };

  const getNotificationIcon = (type) => {
    switch (type) {
      case 'course':
        return '📚';
      case 'deadline':
        return '⏰';
      case 'achievement':
        return '🏆';
      case 'system':
        return '⚙️';
      case 'assessment':
        return '📊';
      case 'reminder':
        return '🔔';
      default:
        return '📢';
    }
  };

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'high':
        return 'border-l-red-500';
      case 'medium':
        return 'border-l-yellow-500';
      case 'low':
        return 'border-l-green-500';
      default:
        return 'border-l-gray-500';
    }
  };

  const formatTimestamp = (timestamp) => {
    const now = new Date();
    const diff = now - timestamp;
    const minutes = Math.floor(diff / (1000 * 60));
    const hours = Math.floor(diff / (1000 * 60 * 60));
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));

    if (minutes < 60) {
      return `${minutes} minute${minutes !== 1 ? 's' : ''} ago`;
    } else if (hours < 24) {
      return `${hours} hour${hours !== 1 ? 's' : ''} ago`;
    } else {
      return `${days} day${days !== 1 ? 's' : ''} ago`;
    }
  };

  const filteredNotifications = getFilteredNotifications();
  const unreadCount = notifications.filter(n => !n.read).length;

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <h1 className="text-3xl font-bold text-gray-800 mb-6">Notifications</h1>
      <div className="grid grid-cols-1 gap-6">
        {filteredNotifications.map((notification) => (
          <div key={notification.id} className="bg-white shadow-md rounded-lg p-6">
            <h2 className="text-xl font-semibold text-gray-700 mb-2">{notification.title}</h2>
            <p className="text-gray-600 mb-4">{notification.message}</p>
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-500">{notification.timestamp.toLocaleString()}</span>
              <a
                href={notification.actionUrl}
                className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline"
              >
                {notification.actionText}
              </a>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Notifications;
