import { apiClient } from './apiClient';
import type { Sale, ApiResponse, PaginatedResponse, CreateSaleRequest } from '../shared/types';
import { API_ENDPOINTS } from '../shared/constants';

export const saleService = {
  getSales: async (page?: number, pageSize?: number): Promise<ApiResponse<PaginatedResponse<Sale>>> => {
    const params = new URLSearchParams();
    if (page) params.append('page', page.toString());
    if (pageSize) params.append('pageSize', pageSize.toString());
    const query = params.toString();
    return apiClient.get<PaginatedResponse<Sale>>(
      `${API_ENDPOINTS.SALES.LIST}${query ? `?${query}` : ''}`
    );
  },

  getSale: async (id: string): Promise<ApiResponse<Sale>> => {
    return apiClient.get<Sale>(API_ENDPOINTS.SALES.GET(id));
  },

  createSale: async (data: CreateSaleRequest): Promise<ApiResponse<Sale>> => {
    return apiClient.post<Sale>(API_ENDPOINTS.SALES.CREATE, data);
  },

  refundSale: async (id: string): Promise<ApiResponse<Sale>> => {
    return apiClient.post<Sale>(API_ENDPOINTS.SALES.REFUND(id));
  },
};

