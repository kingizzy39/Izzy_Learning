import axios from 'axios';

// Create an axios instance with the base URL from environment variables
const apiClient = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8081/api',
});

// Request interceptor to add auth token
apiClient.interceptors.request.use(
  (config) => {
    // Get token from localStorage (we'll implement this in the auth helper)
    const token = localStorage.getItem('accessToken');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor for handling common errors
apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    // Handle common error responses (e.g., 401 Unauthorized)
    if (error.response?.status === 401) {
      // Optionally redirect to login or trigger logout
      // We'll leave this to be handled by the auth context or individual components
    }
    return Promise.reject(error);
  }
);

export default apiClient;
