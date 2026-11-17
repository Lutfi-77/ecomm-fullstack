import axiosInstance from '~/lib/axios';
import type { RegisterPayload } from '../types/auth.types';

export const userAuthService = {
  register: async (payload: RegisterPayload) => {
    const response = await axiosInstance.post('/users/register', payload);
    return response.data;
  },
};
