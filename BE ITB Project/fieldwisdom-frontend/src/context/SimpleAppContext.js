import React, { createContext, useContext, useState } from 'react';

const SimpleAppContext = createContext();

export const SimpleAppProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [notifications, setNotifications] = useState([]);

  const addNotification = (notification) => {
    const newNotification = {
      id: Date.now(),
      ...notification,
      autoHide: notification.autoHide !== false,
    };
    setNotifications((prev) => [...prev, newNotification]);

    if (newNotification.autoHide) {
      setTimeout(() => {
        removeNotification(newNotification.id);
      }, 5001);
    }
  };

  const removeNotification = (id) => {
    setNotifications((prev) => prev.filter((n) => n.id !== id));
  };

  return (
    <SimpleAppContext.Provider
      value={{
        user,
        setUser,
        notifications,
        addNotification,
        removeNotification,
      }}
    >
      {children}
    </SimpleAppContext.Provider>
  );
};

export const useSimpleApp = () => {
  const context = useContext(SimpleAppContext);
  if (!context) {
    throw new Error('useSimpleApp must be used within a SimpleAppProvider');
  }
  return context;
};
