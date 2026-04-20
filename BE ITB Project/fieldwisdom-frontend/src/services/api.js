// API utility functions with authentication
const API_BASE_URL = 'http://localhost:5001/api';

// Get auth headers
const getAuthHeaders = () => {
  const token = localStorage.getItem('token');
  return token ? { Authorization: `Bearer ${token}` } : {};
};

// Generic API call function
export const apiCall = async (endpoint, options = {}) => {
  const url = `${API_BASE_URL}${endpoint}`;
  const headers = {
    'Content-Type': 'application/json',
    ...getAuthHeaders(),
    ...options.headers,
  };

  const response = await fetch(url, {
    ...options,
    headers,
  });

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    throw new Error(errorData.message || `HTTP error! status: ${response.status}`);
  }

  return response.json();
};

// Auth API calls
export const authAPI = {
  login: (credentials) => apiCall('/auth/login', {
    method: 'POST',
    body: JSON.stringify(credentials),
  }),

  register: (userData) => apiCall('/auth/register', {
    method: 'POST',
    body: JSON.stringify(userData),
  }),

  getMe: () => apiCall('/auth/me'),

  updateProfile: (profileData) => apiCall('/auth/profile', {
    method: 'PUT',
    body: JSON.stringify(profileData),
  }),

  changePassword: (passwordData) => apiCall('/auth/change-password', {
    method: 'PUT',
    body: JSON.stringify(passwordData),
  }),
};

// Other API calls can be added here as needed
export const mlAPI = {
  semanticSearch: (query) => apiCall('/ml/search/semantic', {
    method: 'POST',
    body: JSON.stringify(query),
  }),

  classifyFault: (faultData) => apiCall('/ml/classify/fault', {
    method: 'POST',
    body: JSON.stringify(faultData),
  }),

  recordFeedback: (feedbackData) => apiCall('/ml/feedback/record', {
    method: 'POST',
    body: JSON.stringify(feedbackData),
  }),

  recordConfirmation: (confirmationData) => apiCall('/ml/confirmation/record', {
    method: 'POST',
    body: JSON.stringify(confirmationData),
  }),

  getAnalytics: () => apiCall('/ml/analytics'),

  translate: (translationData) => apiCall('/ml/translate', {
    method: 'POST',
    body: JSON.stringify(translationData),
  }),

  analyzeImage: (imageData) => apiCall('/ml/analyze-image', {
    method: 'POST',
    body: JSON.stringify(imageData),
  }),

  getLanguages: () => apiCall('/ml/languages'),
};

export const usersAPI = {
  getTechnicians: (params) => apiCall('/users/technicians', { params }),
};
