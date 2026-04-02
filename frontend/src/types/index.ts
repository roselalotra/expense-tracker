export interface User {
  id: string;
  email: string;
  name?: string;
}

export interface Transaction {
  _id: string;
  type: "income" | "expense";
  amount: number;
  category?: string;
  note?: string;
  date: string;
  createdAt: string;
}

export interface Budget {
  _id: string;
  category: string;
  limit: number;
  createdAt: string;
}

export interface DashboardData {
  totalIncome: number;
  totalExpense: number;
  balance: number;
  recent: Transaction[];
  categoryDistribution: { category: string; total: number }[];
  budgetAlerts: {
    category: string;
    limit: number;
    spent: number;
    alert: boolean;
  }[];
}
