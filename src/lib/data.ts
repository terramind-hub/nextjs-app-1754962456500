// Seed data for finance dashboard components
// Provides realistic sample data for accounts, transactions, budgets, investments, and charts

export interface Account {
  id: string;
  name: string;
  type: 'checking' | 'savings' | 'credit' | 'investment';
  balance: number;
  currency: string;
  lastUpdated: string;
}

export interface Transaction {
  id: string;
  accountId: string;
  amount: number;
  description: string;
  category: string;
  date: string;
  type: 'income' | 'expense';
  merchant?: string;
}

export interface Budget {
  id: string;
  category: string;
  allocated: number;
  spent: number;
  currency: string;
  period: 'monthly' | 'weekly' | 'yearly';
  color: string;
}

export interface Category {
  id: string;
  name: string;
  color: string;
  icon: string;
  budget?: number;
}

export interface Investment {
  id: string;
  symbol: string;
  name: string;
  shares: number;
  currentPrice: number;
  totalValue: number;
  dayChange: number;
  dayChangePercent: number;
  color: string;
}

export interface ExpenseCategory {
  name: string;
  amount: number;
  percentage: number;
  color: string;
}

export interface SpendingDataPoint {
  month: string;
  income: number;
  expenses: number;
  savings: number;
}

// Account data
export const accounts: Account[] = [
  {
    id: 'acc-1',
    name: 'Main Checking',
    type: 'checking',
    balance: 12450.75,
    currency: 'USD',
    lastUpdated: '2024-01-15T10:30:00Z'
  },
  {
    id: 'acc-2',
    name: 'High Yield Savings',
    type: 'savings',
    balance: 45230.20,
    currency: 'USD',
    lastUpdated: '2024-01-15T09:15:00Z'
  },
  {
    id: 'acc-3',
    name: 'Credit Card',
    type: 'credit',
    balance: -2340.50,
    currency: 'USD',
    lastUpdated: '2024-01-15T11:45:00Z'
  },
  {
    id: 'acc-4',
    name: 'Investment Portfolio',
    type: 'investment',
    balance: 87650.30,
    currency: 'USD',
    lastUpdated: '2024-01-15T16:00:00Z'
  }
];

// Transaction data
export const transactions: Transaction[] = [
  {
    id: 'txn-1',
    accountId: 'acc-1',
    amount: -85.50,
    description: 'Grocery Store',
    category: 'Food & Dining',
    date: '2024-01-15',
    type: 'expense',
    merchant: 'Whole Foods Market'
  },
  {
    id: 'txn-2',
    accountId: 'acc-1',
    amount: 3200.00,
    description: 'Salary Deposit',
    category: 'Income',
    date: '2024-01-15',
    type: 'income',
    merchant: 'Tech Corp Inc'
  },
  {
    id: 'txn-3',
    accountId: 'acc-1',
    amount: -45.99,
    description: 'Gas Station',
    category: 'Transportation',
    date: '2024-01-14',
    type: 'expense',
    merchant: 'Shell'
  },
  {
    id: 'txn-4',
    accountId: 'acc-3',
    amount: -120.00,
    description: 'Restaurant',
    category: 'Food & Dining',
    date: '2024-01-14',
    type: 'expense',
    merchant: 'The Steakhouse'
  },
  {
    id: 'txn-5',
    accountId: 'acc-1',
    amount: -1200.00,
    description: 'Rent Payment',
    category: 'Housing',
    date: '2024-01-01',
    type: 'expense',
    merchant: 'Property Management Co'
  },
  {
    id: 'txn-6',
    accountId: 'acc-1',
    amount: -89.99,
    description: 'Internet Bill',
    category: 'Utilities',
    date: '2024-01-13',
    type: 'expense',
    merchant: 'Fiber Internet Co'
  },
  {
    id: 'txn-7',
    accountId: 'acc-2',
    amount: 500.00,
    description: 'Transfer from Checking',
    category: 'Transfer',
    date: '2024-01-12',
    type: 'income'
  },
  {
    id: 'txn-8',
    accountId: 'acc-1',
    amount: -25.00,
    description: 'Coffee Shop',
    category: 'Food & Dining',
    date: '2024-01-12',
    type: 'expense',
    merchant: 'Local Coffee Co'
  }
];

// Budget data
export const budgets: Budget[] = [
  {
    id: 'budget-1',
    category: 'Food & Dining',
    allocated: 600.00,
    spent: 231.49,
    currency: 'USD',
    period: 'monthly',
    color: '#00ff41'
  },
  {
    id: 'budget-2',
    category: 'Transportation',
    allocated: 300.00,
    spent: 145.99,
    currency: 'USD',
    period: 'monthly',
    color: '#ff0080'
  },
  {
    id: 'budget-3',
    category: 'Housing',
    allocated: 1500.00,
    spent: 1200.00,
    currency: 'USD',
    period: 'monthly',
    color: '#0080ff'
  },
  {
    id: 'budget-4',
    category: 'Utilities',
    allocated: 200.00,
    spent: 89.99,
    currency: 'USD',
    period: 'monthly',
    color: '#ffff00'
  },
  {
    id: 'budget-5',
    category: 'Entertainment',
    allocated: 250.00,
    spent: 75.50,
    currency: 'USD',
    period: 'monthly',
    color: '#ff4000'
  },
  {
    id: 'budget-6',
    category: 'Shopping',
    allocated: 400.00,
    spent: 320.25,
    currency: 'USD',
    period: 'monthly',
    color: '#8000ff'
  }
];

// Category data
export const categories: Category[] = [
  { id: 'cat-1', name: 'Food & Dining', color: '#00ff41', icon: '🍽️', budget: 600 },
  { id: 'cat-2', name: 'Transportation', color: '#ff0080', icon: '🚗', budget: 300 },
  { id: 'cat-3', name: 'Housing', color: '#0080ff', icon: '🏠', budget: 1500 },
  { id: 'cat-4', name: 'Utilities', color: '#ffff00', icon: '⚡', budget: 200 },
  { id: 'cat-5', name: 'Entertainment', color: '#ff4000', icon: '🎬', budget: 250 },
  { id: 'cat-6', name: 'Shopping', color: '#8000ff', icon: '🛍️', budget: 400 },
  { id: 'cat-7', name: 'Healthcare', color: '#00ffff', icon: '🏥', budget: 300 },
  { id: 'cat-8', name: 'Income', color: '#00ff00', icon: '💰' }
];

// Investment data
export const investments: Investment[] = [
  {
    id: 'inv-1',
    symbol: 'AAPL',
    name: 'Apple Inc.',
    shares: 50,
    currentPrice: 185.25,
    totalValue: 9262.50,
    dayChange: 2.15,
    dayChangePercent: 1.17,
    color: '#00ff41'
  },
  {
    id: 'inv-2',
    symbol: 'GOOGL',
    name: 'Alphabet Inc.',
    shares: 25,
    currentPrice: 142.80,
    totalValue: 3570.00,
    dayChange: -1.25,
    dayChangePercent: -0.87,
    color: '#ff0080'
  },
  {
    id: 'inv-3',
    symbol: 'MSFT',
    name: 'Microsoft Corp.',
    shares: 30,
    currentPrice: 378.90,
    totalValue: 11367.00,
    dayChange: 5.40,
    dayChangePercent: 1.45,
    color: '#0080ff'
  },
  {
    id: 'inv-4',
    symbol: 'TSLA',
    name: 'Tesla Inc.',
    shares: 15,
    currentPrice: 248.50,
    totalValue: 3727.50,
    dayChange: -8.20,
    dayChangePercent: -3.19,
    color: '#ffff00'
  },
  {
    id: 'inv-5',
    symbol: 'NVDA',
    name: 'NVIDIA Corp.',
    shares: 20,
    currentPrice: 875.30,
    totalValue: 17506.00,
    dayChange: 12.75,
    dayChangePercent: 1.48,
    color: '#ff4000'
  }
];

// Expense breakdown data
export const expenseCategories: ExpenseCategory[] = [
  { name: 'Housing', amount: 1200.00, percentage: 35.2, color: '#0080ff' },
  { name: 'Food & Dining', amount: 231.49, percentage: 6.8, color: '#00ff41' },
  { name: 'Transportation', amount: 145.99, percentage: 4.3, color: '#ff0080' },
  { name: 'Shopping', amount: 320.25, percentage: 9.4, color: '#8000ff' },
  { name: 'Utilities', amount: 89.99, percentage: 2.6, color: '#ffff00' },
  { name: 'Entertainment', amount: 75.50, percentage: 2.2, color: '#ff4000' },
  { name: 'Healthcare', amount: 180.00, percentage: 5.3, color: '#00ffff' },
  { name: 'Other', amount: 1165.78, percentage: 34.2, color: '#808080' }
];

// Spending chart data
export const spendingData: SpendingDataPoint[] = [
  { month: 'Jul', income: 5200, expenses: 3800, savings: 1400 },
  { month: 'Aug', income: 5200, expenses: 4100, savings: 1100 },
  { month: 'Sep', income: 5400, expenses: 3900, savings: 1500 },
  { month: 'Oct', income: 5200, expenses: 4200, savings: 1000 },
  { month: 'Nov', income: 5600, expenses: 4000, savings: 1600 },
  { month: 'Dec', income: 5800, expenses: 4500, savings: 1300 },
  { month: 'Jan', income: 5200, expenses: 3400, savings: 1800 }
];

// Export aliases for consistency
export { accounts as seedAccounts };
export { transactions as seedTransactions };
export { budgets as seedBudgets };
export { categories as seedCategories };
export { investments as seedInvestments };