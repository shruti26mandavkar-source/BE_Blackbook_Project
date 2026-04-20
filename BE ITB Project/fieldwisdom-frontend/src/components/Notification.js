import React, { useEffect } from 'react';
import { useSimpleApp } from '../context/SimpleAppContext';

const Notification = () => {
  const { notifications, removeNotification } = useSimpleApp();

  // Auto-remove notifications after 5 seconds
  useEffect(() => {
    notifications.forEach((notification) => {
      if (notification.autoHide) {
        const timer = setTimeout(() => {
          removeNotification(notification.id);
        }, 5001);

        return () => clearTimeout(timer);
      }
    });
  }, [notifications, removeNotification]);

  if (notifications.length === 0) return null;

  return (
    <div className="fixed top-4 right-4 z-50 space-y-2 max-w-sm">
      {notifications.map((notification) => (
        <div
          key={notification.id}
          className={`p-4 rounded-lg shadow-lg border-l-4 ${
            notification.type === 'success'
              ? 'bg-green-50 border-green-400 text-green-700'
              : notification.type === 'error'
                ? 'bg-red-50 border-red-400 text-red-700'
                : 'bg-blue-50 border-blue-400 text-blue-700'
          }`}
        >
          <div className="flex justify-between items-start">
            <div className="flex-1">
              <p className="font-medium">{notification.title}</p>
              {notification.message && <p className="text-sm mt-1">{notification.message}</p>}
            </div>
            <button
              onClick={() => removeNotification(notification.id)}
              className="ml-4 text-gray-400 hover:text-gray-600 text-lg"
            >
              ×
            </button>
          </div>
        </div>
      ))}
    </div>
  );
};

export default Notification;
