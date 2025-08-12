// Core financial data types for the finance dashboard

export type Account = {
  id: string;
  name: string;
  type: 'checking' | 'savings' | 'credit' | 'investment' | 'loan';
  balance: number;
  currency: string;
  institution?: string;
  accountNumber?: string;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
};

export type Transaction = {
  id: string;
  accountId: string;
  amount: number;
  currency: string;
  description: string;
  category: string;
  subcategory?: string;
  type: 'income' | 'expense' | 'transfer';
  date: Date;
  merchant?: string;
  location?: string;
  tags?: string[];
  isRecurring?: boolean;
  recurringFrequency?: 'daily' | 'weekly' | 'monthly' | 'yearly';
  notes?: string;
  createdAt: Date;
  updatedAt: Date;
};

export type Budget = {
  id: string;
  name: string;
  category: string;
  subcategory?: string;
  budgetedAmount: number;
  spentAmount: number;
  currency: string;
  period: 'weekly' | 'monthly' | 'quarterly' | 'yearly';
  startDate: Date;
  endDate: Date;
  alertThreshold?: number; // Percentage (0-100)
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
};

export type Investment = {
  id: string;
  symbol: string;
  name: string;
  type: 'stock' | 'bond' | 'etf' | 'mutual_fund' | 'crypto' | 'commodity' | 'real_estate';
  quantity: number;
  purchasePrice: number;
  currentPrice: number;
  currency: string;
  purchaseDate: Date;
  marketValue: number;
  gainLoss: number;
  gainLossPercentage: number;
  dividendYield?: number;
  sector?: string;
  exchange?: string;
  lastUpdated: Date;
};

export type ExpenseCategory = {
  id: string;
  name: string;
  color: string;
  icon?: string;
  parentCategoryId?: string;
  budgetLimit?: number;
  currency?: string;
  description?: string;
  isActive: boolean;
  sortOrder: number;
  createdAt: Date;
  updatedAt: Date;
};

export type ChartDataPoint = {
  label: string;
  value: number;
  date?: Date;
  category?: string;
  color?: string;
  percentage?: number;
  metadata?: Record<string, any>;
};

// Utility types for financial calculations
export type CurrencyCode = 'USD' | 'EUR' | 'GBP' | 'JPY' | 'CAD' | 'AUD' | 'CHF' | 'CNY' | 'INR';

export type TimeRange = {
  start: Date;
  end: Date;
  period: 'day' | 'week' | 'month' | 'quarter' | 'year' | 'custom';
};

export type FinancialSummary = {
  totalIncome: number;
  totalExpenses: number;
  netIncome: number;
  totalAssets: number;
  totalLiabilities: number;
  netWorth: number;
  currency: string;
  period: TimeRange;
  lastUpdated: Date;
};

// Chart-specific types for different visualization components
export type SpendingChartData = ChartDataPoint & {
  category: string;
  amount: number;
  percentage: number;
};

export type InvestmentChartData = ChartDataPoint & {
  symbol: string;
  allocation: number;
  performance: number;
};

export type BudgetProgress = {
  budgetId: string;
  category: string;
  budgeted: number;
  spent: number;
  remaining: number;
  percentage: number;
  status: 'under' | 'on_track' | 'over' | 'exceeded';
  daysRemaining: number;
};

// Filter and sorting types
export type TransactionFilter = {
  accountIds?: string[];
  categories?: string[];
  types?: Transaction['type'][];
  dateRange?: TimeRange;
  amountRange?: { min: number; max: number };
  searchTerm?: string;
};

export type SortOption = {
  field: string;
  direction: 'asc' | 'desc';
};

// API response types
export type ApiResponse<T> = {
  data: T;
  success: boolean;
  message?: string;
  error?: string;
  timestamp: Date;
};

export type PaginatedResponse<T> = ApiResponse<T[]> & {
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
    hasNext: boolean;
    hasPrev: boolean;
  };
};