// Role-based permissions for FieldWisdom application

export const ROLES = {
  CLIENT: 'client',
  TECHNICIAN_EXPERT: 'technician_expert',
  JUNIOR_TECHNICIAN: 'junior_technician',
  ADMIN: 'admin',
};

export const PERMISSIONS = {
  // Client permissions
  [ROLES.CLIENT]: {
    pages: [
      '/dashboard',
      '/raise-issue',
      '/service-tracking',
      '/chatbot',
      '/profile',
    ],
    name: 'Client',
  },
  // Technician (Expert) permissions
  [ROLES.TECHNICIAN_EXPERT]: {
    pages: [
      '/dashboard',
      '/knowledge-capture-wizard',
      '/validate-solutions',
      '/immediate-help',
      '/training-knowledge-transfer',
      '/performance-monitoring',
      '/profile',
    ],
    name: 'Technician (Expert)',
  },
  // Junior Technician (Fresher) permissions
  [ROLES.JUNIOR_TECHNICIAN]: {
    pages: [
      '/dashboard',
      '/real-time-assistance',
      '/raise-issue',
      '/assigned-tasks',
      '/knowledge-search',
      '/immediate-help',
      '/profile',
    ],
    name: 'Junior Technician',
  },
  // Admin permissions - only admin section pages
  [ROLES.ADMIN]: {
    pages: [
      '/dashboard',
      '/admin/user-role-management',
      '/admin/knowledge-base-control',
      '/admin/system-monitoring',
      '/admin/reports-analytics',
      '/admin/emergency-escalation-control',
    ],
    name: 'Admin',
  },
};

export const hasPermission = (userRole, pagePath) => {
  if (!userRole || !PERMISSIONS[userRole]) return false;
  return PERMISSIONS[userRole].pages.includes(pagePath);
};

export const getRoleDisplayName = (userRole) => {
  if (!userRole || !PERMISSIONS[userRole]) return 'User';
  return PERMISSIONS[userRole].name;
};

export const getAllowedPages = (userRole) => {
  if (!userRole || !PERMISSIONS[userRole]) return [];
  return PERMISSIONS[userRole].pages;
};
