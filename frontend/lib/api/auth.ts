import apiClient from './client';

// Auth API functions
export const authAPI = {
  login: (credentials: { email: string; password: string }) => {
    return apiClient.post('/auth/login', credentials);
  },
  register: (userData: {
    email: string;
    password: string;
    name: string;
    role: 'student' | 'lecturer';
  }) => {
    return apiClient.post('/auth/register', userData);
  },
  logout: () => {
    return apiClient.post('/auth/logout');
  },
  // Add more auth-related endpoints as needed
};

export default authAPI;
