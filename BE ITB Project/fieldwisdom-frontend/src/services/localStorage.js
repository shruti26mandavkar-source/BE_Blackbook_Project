// Local storage service for persisting data
export const storage = {
  // Get item from localStorage
  get: (key, defaultValue = null) => {
    try {
      const item = localStorage.getItem(key);
      return item ? JSON.parse(item) : defaultValue;
    } catch (error) {
      console.error(`Error getting ${key} from localStorage:`, error);
      return defaultValue;
    }
  },

  // Set item in localStorage
  set: (key, value) => {
    try {
      localStorage.setItem(key, JSON.stringify(value));
      return true;
    } catch (error) {
      console.error(`Error setting ${key} in localStorage:`, error);
      return false;
    }
  },

  // Remove item from localStorage
  remove: (key) => {
    try {
      localStorage.removeItem(key);
      return true;
    } catch (error) {
      console.error(`Error removing ${key} from localStorage:`, error);
      return false;
    }
  },

  // Clear all localStorage
  clear: () => {
    try {
      localStorage.clear();
      return true;
    } catch (error) {
      console.error('Error clearing localStorage:', error);
      return false;
    }
  },
};

// Specific storage keys and functions
export const appStorage = {
  // User preferences
  getUserPreferences: () =>
    storage.get('userPreferences', {
      theme: 'light',
      language: 'en',
      notifications: true,
    }),

  setUserPreferences: (preferences) => storage.set('userPreferences', preferences),

  // Recent searches
  getRecentSearches: () => storage.get('recentSearches', []),

  addRecentSearch: (searchTerm) => {
    const searches = appStorage.getRecentSearches();
    const newSearches = [searchTerm, ...searches.filter((s) => s !== searchTerm)].slice(0, 10);
    storage.set('recentSearches', newSearches);
    return newSearches;
  },

  clearRecentSearches: () => storage.set('recentSearches', []),

  // Form drafts
  getFormDraft: (formId) => storage.get(`draft_${formId}`, null),

  saveFormDraft: (formId, data) => storage.set(`draft_${formId}`, data),

  clearFormDraft: (formId) => storage.remove(`draft_${formId}`),

  // User session
  getSession: () => storage.get('userSession', null),

  setSession: (session) => storage.set('userSession', session),

  clearSession: () => storage.remove('userSession'),
};
