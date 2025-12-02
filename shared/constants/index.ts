// Shared constants for POS System

export const USER_ROLES = {
  CASHIER: 'cashier',
  MANAGER: 'manager',
  ADMIN: 'admin',
} as const;

export const PAYMENT_METHODS = {
  CASH: 'cash',
  CARD: 'card',
  MOBILE_PAYMENT: 'mobile_payment',
} as const;

export const SALE_STATUS = {
  COMPLETED: 'completed',
  REFUNDED: 'refunded',
  CANCELLED: 'cancelled',
} as const;

export const INVENTORY_TRANSACTION_TYPES = {
  PURCHASE: 'purchase',
  SALE: 'sale',
  ADJUSTMENT: 'adjustment',
  RETURN: 'return',
} as const;

export const API_ENDPOINTS = {
  AUTH: {
    LOGIN: '/api/auth/login',
    LOGOUT: '/api/auth/logout',
    ME: '/api/auth/me',
  },
  PRODUCTS: {
    LIST: '/api/products',
    CREATE: '/api/products',
    GET: (id: string) => `/api/products/${id}`,
    UPDATE: (id: string) => `/api/products/${id}`,
    DELETE: (id: string) => `/api/products/${id}`,
  },
  SALES: {
    LIST: '/api/sales',
    CREATE: '/api/sales',
    GET: (id: string) => `/api/sales/${id}`,
    REFUND: (id: string) => `/api/sales/${id}/refund`,
  },
  INVENTORY: {
    TRANSACTIONS: '/api/inventory/transactions',
    ADJUST: '/api/inventory/adjust',
  },
} as const;

