// Shared TypeScript types for POS System

export interface User {
  id: string;
  email: string;
  name?: string;
  role: 'cashier' | 'manager' | 'admin';
  createdAt: string;
  updatedAt: string;
}

export interface Product {
  id: string;
  name: string;
  description?: string;
  price: number;
  cost?: number;
  sku?: string;
  barcode?: string;
  category?: string;
  imageUrl?: string;
  stock: number;
  minStock: number;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface Sale {
  id: string;
  userId: string;
  user?: User;
  total: number;
  subtotal: number;
  tax: number;
  discount: number;
  paymentMethod: 'cash' | 'card' | 'mobile_payment';
  status: 'completed' | 'refunded' | 'cancelled';
  createdAt: string;
  updatedAt: string;
  items: SaleItem[];
}

export interface SaleItem {
  id: string;
  saleId: string;
  productId: string;
  product?: Product;
  quantity: number;
  price: number;
  subtotal: number;
  createdAt: string;
}

export interface InventoryTransaction {
  id: string;
  productId: string;
  product?: Product;
  type: 'purchase' | 'sale' | 'adjustment' | 'return';
  quantity: number;
  previousStock: number;
  newStock: number;
  notes?: string;
  createdAt: string;
  createdBy?: string;
}

// API Response types
export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}

export interface PaginatedResponse<T> {
  items: T[];
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
}

// Request types
export interface CreateProductRequest {
  name: string;
  description?: string;
  price: number;
  cost?: number;
  sku?: string;
  barcode?: string;
  category?: string;
  imageUrl?: string;
  stock?: number;
  minStock?: number;
}

export interface UpdateProductRequest extends Partial<CreateProductRequest> {
  isActive?: boolean;
}

export interface CreateSaleRequest {
  items: {
    productId: string;
    quantity: number;
  }[];
  paymentMethod: 'cash' | 'card' | 'mobile_payment';
  discount?: number;
  tax?: number;
}

export interface LoginRequest {
  email: string;
  password: string;
}

export interface LoginResponse {
  access_token: string;
  token_type: string;
  user: User;
}

