import axios from 'axios';

// Base URL for the API
const BASE_URL = 'https://dev.palamautigerreserve.in/api/v1';

export const apiClient = axios.create({
  baseURL: BASE_URL,
  headers: {
    'Content-Type': 'application/json',
    'Accept': 'application/json'
  },
  timeout: 10000,
});

// We will inject the token dynamically from AuthContext
let authToken: string | null = null;

export const setAuthToken = (token: string | null) => {
  authToken = token;
};

// Request interceptor to attach token
apiClient.interceptors.request.use((config) => {
  if (authToken) {
    config.headers.Authorization = `Bearer ${authToken}`;
  }
  return config;
}, (error) => {
  return Promise.reject(error);
});

// Response interceptor for global error handling
apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    console.log('API Error:', error.message);
    return Promise.reject(error);
  }
);

import { setupMockApi } from './mockApi';
// Enable mock API since backend is not available locally
// setupMockApi(apiClient);
