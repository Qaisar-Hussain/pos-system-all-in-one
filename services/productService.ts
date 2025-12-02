import { apiClient } from './apiClient';
import type { Product, ApiResponse, PaginatedResponse, CreateProductRequest, UpdateProductRequest } from '../shared/types';
import { API_ENDPOINTS } from '../shared/constants';

export const productService = {
  getProducts: async (page?: number, pageSize?: number): Promise<ApiResponse<PaginatedResponse<Product>>> => {
    const params = new URLSearchParams();
    if (page) params.append('page', page.toString());
    if (pageSize) params.append('pageSize', pageSize.toString());
    const query = params.toString();
    return apiClient.get<PaginatedResponse<Product>>(
      `${API_ENDPOINTS.PRODUCTS.LIST}${query ? `?${query}` : ''}`
    );
  },

  getProduct: async (id: string): Promise<ApiResponse<Product>> => {
    return apiClient.get<Product>(API_ENDPOINTS.PRODUCTS.GET(id));
  },

  createProduct: async (data: CreateProductRequest): Promise<ApiResponse<Product>> => {
    return apiClient.post<Product>(API_ENDPOINTS.PRODUCTS.CREATE, data);
  },

  updateProduct: async (id: string, data: UpdateProductRequest): Promise<ApiResponse<Product>> => {
    return apiClient.put<Product>(API_ENDPOINTS.PRODUCTS.UPDATE(id), data);
  },

  deleteProduct: async (id: string): Promise<ApiResponse<void>> => {
    return apiClient.delete<void>(API_ENDPOINTS.PRODUCTS.DELETE(id));
  },
};

