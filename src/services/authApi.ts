import { apiClient } from './apiClient';
import { LoginResponse } from '../types/auth';

export const authApi = {
  login: async (email: string, password: string): Promise<LoginResponse> => {
    // Attempt standard login endpoint
    const response = await apiClient.post('/login', {
      email,
      password,
    });
    return response.data;
  },
};
