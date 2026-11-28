import axiosInstance from '~/lib/axios';
import type { LoginPayload, RegisterPayload } from '../types/auth.types';

export const userAuthService = {
  register: async (payload: RegisterPayload) => {
    const response = await axiosInstance.post('/users/register', payload);
    return response.data;
  },

  login: async (payload: LoginPayload) => {
    const response = await axiosInstance.post('/users/login', payload);
    const { token } = response.data.data;
    if (token) {
      localStorage.setItem('token', token);
    }
    return response.data;
  },

  logout: () => {
    localStorage.removeItem('token');
  },

  getToken: () => {
    return localStorage.getItem('token');
  },
};
