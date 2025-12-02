import { apiClient } from './apiClient';
import type { LoginRequest, LoginResponse, User, ApiResponse } from '../shared/types';
import { API_ENDPOINTS } from '../shared/constants';

export const authService = {
  login: async (credentials: LoginRequest): Promise<ApiResponse<LoginResponse>> => {
    return apiClient.post<LoginResponse>(API_ENDPOINTS.AUTH.LOGIN, credentials);
  },

  logout: async (): Promise<ApiResponse<void>> => {
    return apiClient.post<void>(API_ENDPOINTS.AUTH.LOGOUT);
  },

  getCurrentUser: async (): Promise<ApiResponse<User>> => {
    return apiClient.get<User>(API_ENDPOINTS.AUTH.ME);
  },
};

