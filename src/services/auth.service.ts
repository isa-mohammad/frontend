import apiClient from './apiClient';

interface LoginResponse {
  success: boolean;
  token: string;
  user: {
    id: string;
    name: string;
    email: string;
    role: string;
  };
}

export const login = async (credentials: any) => {
  const response = await apiClient.post<LoginResponse>('/users/login', credentials);
  return response.data;
};

export const register = async (userData: any) => {
  const response = await apiClient.post<LoginResponse>('/users/register', userData);
  return response.data;
};

export const forgotPassword = async (email: string) => {
  const response = await apiClient.post('/users/forgot-password', { email });
  return response.data;
};

export const verifyOTP = async (email: string, otp: string) => {
  const response = await apiClient.post('/users/verify-otp', { email, otp });
  return response.data;
};

export const resetPassword = async (data: any) => {
  const response = await apiClient.post('/users/reset-password', data);
  return response.data;
};
