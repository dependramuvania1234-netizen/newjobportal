// API Configuration
const API_URL = process.env.REACT_APP_API_URL || 'http://127.0.0.1:8000/api';
const API_TIMEOUT = parseInt(process.env.REACT_APP_API_TIMEOUT) || 30000;

const API_ENDPOINTS = {
  // Authentication
  AUTH_LOGIN: '/auth/users/login/',
  AUTH_REGISTER: '/auth/users/register/',
  AUTH_LOGOUT: '/auth/users/logout/',
  AUTH_PROFILE: '/auth/users/profile/',
  
  // Jobs
  JOBS_LIST: '/jobs/',
  JOBS_DETAIL: '/jobs/{id}/',
  JOBS_SEARCH: '/jobs/search/',
  JOBS_FILTER: '/jobs/filter/',
  
  // Applications
  APPLICATIONS_LIST: '/applications/',
  APPLICATIONS_MY: '/applications/my_applications/',
  APPLICATIONS_APPLY: '/applications/',
  APPLICATIONS_UPDATE: '/applications/{id}/update_status/',
};

export { API_URL, API_TIMEOUT, API_ENDPOINTS };

