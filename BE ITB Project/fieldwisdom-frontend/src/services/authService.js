import { storage } from './localStorage';

// Local users database
const USERS_KEY = 'registeredUsers';

export const authService = {
  // Get all users
  getUsers: () => storage.get(USERS_KEY, []),

  // Register new user
  register: (userData) => {
    const users = authService.getUsers();
    
    // Check if email exists
    const emailExists = users.some(user => user.email === userData.email);
    if (emailExists) {
      throw new Error('Email already registered');
    }

    // Add user
    const newUser = {
      id: Date.now().toString(),
      ...userData,
      createdAt: new Date().toISOString(),
    };

    const updatedUsers = [...users, newUser];
    storage.set(USERS_KEY, updatedUsers);

    return { success: true, user: newUser };
  },

  // Login
  login: (credentials) => {
    const users = authService.getUsers();
    
    // Find user by email and role
    const user = users.find(u => u.email === credentials.email && u.role === credentials.role);
    
    if (!user) {
      throw new Error('Invalid email or role');
    }

    // Check password
    if (user.password !== credentials.password) {
      throw new Error('Invalid password');
    }

    const token = `fw-token-${user.id}-${Date.now()}`;
    
    // Set session
    storage.set('userSession', {
      token,
      user: {
        id: user.id,
        email: user.email,
        role: user.role,
        mobile: user.mobile,
        employeeId: user.employeeId,
        language: user.language || 'en',
      },
    });

    return {
      success: true,
      data: {
        token,
        user: {
          id: user.id,
          email: user.email,
          role: user.role,
          mobile: user.mobile,
          employeeId: user.employeeId,
          language: user.language || 'en',
        },
      },
    };
  },

  // Get current user
  getCurrentUser: () => {
    const session = storage.get('userSession');
    return session ? session.user : null;
  },

  // Logout
  logout: () => {
    storage.remove('userSession');
  },

  // Check if authenticated
  isAuthenticated: () => {
    const session = storage.get('userSession');
    return !!session && !!session.user;
  },
};

