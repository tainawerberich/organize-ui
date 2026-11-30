// API Response Types

export interface AuthResponse {
  id: number;
  email: string;
  name: string;
  accessToken: string;
  refreshToken: string;
  createdAt: string;
}

export interface User {
  id: number;
  email: string;
  name: string;
  createdAt: string;
}

export interface Project {
  id: number;
  title: string;
  description?: string;
  startDate?: string;
  endDate?: string;
  ownerId: number;
  createdAt: string;
}

export interface BudgetItem {
  id: number;
  projectId: number;
  title: string;
  amountPlanned: number;
  category?: string;
  notes?: string;
  itemType: 'custeio' | 'capital';
}

export interface Transaction {
  id: number;
  projectId: number;
  budgetItemId?: number;
  amount: number;
  date: string;
  description?: string;
  type: 'expense' | 'revenue';
  recordedById: number;
}

export interface DashboardMetrics {
  projectsCount: number;
  transactionsCount: number;
  totalPlanned: number;
  totalRealized: number;
}
