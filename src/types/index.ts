import type { Role, ProductUnit, PaymentMethod, PaymentStatus, SaleStatus, NotificationType, NotificationStatus, InventoryAction, SupplierStatus, CustomerStatus } from '@prisma/client';

// ==========================================
// Re-export Prisma enums
// ==========================================
export type {
  Role,
  ProductUnit,
  PaymentMethod,
  PaymentStatus,
  SaleStatus,
  NotificationType,
  NotificationStatus,
  InventoryAction,
  SupplierStatus,
  CustomerStatus,
};

// ==========================================
// Auth Types
// ==========================================

export interface AuthSession {
  user: {
    id: string;
    email: string;
    firstName: string;
    lastName: string;
    role: Role;
    avatar?: string;
  };
  expires: string;
}

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface RegisterCredentials {
  email: string;
  password: string;
  firstName: string;
  lastName: string;
  phone?: string;
  role?: Role;
}

export interface ForgotPasswordCredentials {
  email: string;
}

export interface ResetPasswordCredentials {
  token: string;
  password: string;
}

// ==========================================
// Product Types
// ==========================================

export interface ProductFormData {
  name: string;
  description?: string;
  sku?: string;
  barcode?: string;
  categoryId: string;
  brandId?: string;
  unit: ProductUnit;
  purchasePrice: number;
  salePrice: number;
  taxRate: number;
  discount: number;
  stockQuantity: number;
  minStockLevel: number;
  maxStockLevel?: number;
  weight?: number;
  dimensions?: string;
  expirationDate?: string;
  isFeatured: boolean;
  isActive: boolean;
}

export interface ProductFilters {
  search?: string;
  categoryId?: string;
  brandId?: string;
  minPrice?: number;
  maxPrice?: number;
  inStock?: boolean;
  lowStock?: boolean;
  expired?: boolean;
  sortBy?: 'name' | 'price' | 'stock' | 'createdAt';
  sortOrder?: 'asc' | 'desc';
  page?: number;
  limit?: number;
}

// ==========================================
// Sale Types
// ==========================================

export interface CartItem {
  productId: string;
  name: string;
  sku: string;
  barcode?: string;
  salePrice: number;
  taxRate: number;
  discount: number;
  quantity: number;
  maxStock: number;
}

export interface SaleFormData {
  customerId?: string;
  items: {
    productId: string;
    quantity: number;
    unitPrice: number;
    discount: number;
  }[];
  paymentMethod: PaymentMethod;
  notes?: string;
}

export interface POSState {
  items: CartItem[];
  customerId?: string;
  discount: number;
  paymentMethod: PaymentMethod;
  addItem: (item: CartItem) => void;
  removeItem: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
  setCustomer: (customerId?: string) => void;
  setDiscount: (discount: number) => void;
  setPaymentMethod: (method: PaymentMethod) => void;
  subtotal: number;
  taxAmount: number;
  totalAmount: number;
}

// ==========================================
// Customer Types
// ==========================================

export interface CustomerFormData {
  firstName: string;
  lastName: string;
  email?: string;
  phone?: string;
  address?: string;
  city?: string;
  state?: string;
  zipCode?: string;
  country?: string;
  creditLimit?: number;
  notes?: string;
}

export interface CustomerFilters {
  search?: string;
  status?: CustomerStatus;
  hasDebt?: boolean;
  sortBy?: 'name' | 'totalSpent' | 'createdAt';
  sortOrder?: 'asc' | 'desc';
  page?: number;
  limit?: number;
}

// ==========================================
// Supplier Types
// ==========================================

export interface SupplierFormData {
  name: string;
  contactName?: string;
  email?: string;
  phone?: string;
  address?: string;
  city?: string;
  state?: string;
  zipCode?: string;
  country?: string;
  taxId?: string;
  website?: string;
  status?: SupplierStatus;
  notes?: string;
}

// ==========================================
// Purchase Types
// ==========================================

export interface PurchaseFormData {
  supplierId: string;
  items: {
    productId: string;
    quantity: number;
    unitPrice: number;
    expirationDate?: string;
  }[];
  notes?: string;
}

// ==========================================
// Inventory Types
// ==========================================

export interface InventoryAdjustment {
  productId: string;
  action: InventoryAction;
  quantity: number;
  reason?: string;
}

export interface InventoryFilters {
  search?: string;
  categoryId?: string;
  lowStock?: boolean;
  expired?: boolean;
  sortBy?: 'name' | 'stock' | 'expirationDate';
  sortOrder?: 'asc' | 'desc';
  page?: number;
  limit?: number;
}

// ==========================================
// Notification Types
// ==========================================

export interface NotificationData {
  id: string;
  type: NotificationType;
  title: string;
  message: string;
  status: NotificationStatus;
  link?: string;
  createdAt: Date;
  readAt?: Date;
}

// ==========================================
// Report Types
// ==========================================

export interface DateRange {
  from: Date;
  to: Date;
}

export interface SalesReport {
  totalSales: number;
  totalRevenue: number;
  totalTax: number;
  totalDiscount: number;
  averageOrderValue: number;
  transactionCount: number;
  dailySales: {
    date: string;
    revenue: number;
    transactions: number;
  }[];
  topProducts: {
    name: string;
    quantity: number;
    revenue: number;
  }[];
  paymentMethodBreakdown: {
    method: PaymentMethod;
    amount: number;
    count: number;
  }[];
}

export interface InventoryReport {
  totalProducts: number;
  totalStockValue: number;
  lowStockCount: number;
  outOfStockCount: number;
  expiredCount: number;
  categoryBreakdown: {
    category: string;
    count: number;
    value: number;
  }[];
}

// ==========================================
// API Response Types
// ==========================================

export interface ApiResponse<T = unknown> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
  meta?: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}

export interface PaginationParams {
  page: number;
  limit: number;
}

export interface PaginatedResponse<T> {
  data: T[];
  meta: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}

// ==========================================
// Dashboard Types
// ==========================================

export interface DashboardStats {
  totalSales: number;
  dailySales: number;
  monthlySales: number;
  totalRevenue: number;
  dailyRevenue: number;
  monthlyRevenue: number;
  totalProducts: number;
  lowStockProducts: number;
  expiredProducts: number;
  totalCustomers: number;
  totalSuppliers: number;
  pendingPayments: number;
  salesTrend: {
    date: string;
    revenue: number;
    transactions: number;
  }[];
  recentSales: {
    id: string;
    invoiceNumber: string;
    customerName?: string;
    totalAmount: number;
    status: SaleStatus;
    createdAt: Date;
  }[];
  topProducts: {
    id: string;
    name: string;
    quantity: number;
    revenue: number;
  }[];
}

// ==========================================
// Settings Types
// ==========================================

export interface SystemSettings {
  storeName: string;
  storeAddress: string;
  storePhone: string;
  storeEmail: string;
  taxNumber: string;
  currency: string;
  currencySymbol: string;
  taxRate: number;
  receiptHeader: string;
  receiptFooter: string;
  lowStockThreshold: number;
  enableBarcode: boolean;
  enableLoyalty: boolean;
  loyaltyPointsPerDollar: number;
  dateFormat: string;
  timeFormat: string;
  language: string;
}
