export const API_ENDPOINTS = {
  LOGIN: '/api/auth/login',
  LOGOUT: '/api/auth/logout',
  VERIFY_TOKEN: '/api/auth/verify',
  REFRESH_TOKEN: '/api/auth/refresh',
};

export const STORAGE_KEYS = {
  AUTH_TOKEN: 'authToken',
  USER_DATA: 'userData',
  REFRESH_TOKEN: 'refreshToken',
};

export const ROUTES = {
  LOGIN: '/login',
  DASHBOARD: '/',
  DEMO_DETAIL: '/demo/:demoId',
};

// Demo URLs from environment variables
export const BASE_URL = import.meta.env.VITE_BASE_URL || 'http://localhost';
export const PROXY_URL = import.meta.env.VITE_PROXY_URL || 'http://localhost:8500';
export const VISION_PORT = import.meta.env.VITE_VISION_PORT || '8503';
export const LOYALTY_PORT = import.meta.env.VITE_LOYALTY_PORT || '8502';
export const NURSING_PORT = import.meta.env.VITE_NURSING_PORT || '8504';
export const CROP_PORT = import.meta.env.VITE_CROP_PORT || '8507';
export const VEGETATION_PORT = import.meta.env.VITE_VEGETATION_PORT || '8506';
export const BAG_DETECTION_PORT = import.meta.env.VITE_BAG_DETECTION_PORT || '8505';
export const HEALTHCARE_URL = import.meta.env.VITE_HEALTHCARE_URL || '';
export const MAINTENANCE_URL = import.meta.env.VITE_MAINTENANCE_URL || '';
export const FRAUD_URL = import.meta.env.VITE_FRAUD_URL || '';
export const ANALYTICS_URL = import.meta.env.VITE_ANALYTICS_URL || '';
