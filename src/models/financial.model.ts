export interface Transaction {
  id: string;
  type: 'income' | 'expense';
  category: string;
  amount: number;
  date: string;
  description: string;
  paymentMethod?: 'Cash' | 'Bank' | 'e-Wallet' | 'Credit Card';
}

export interface Budget {
  id: string;
  category: string;
  limit: number;
}

export interface SavingsGoal {
  id: string;
  name: string;
  targetAmount: number;
  currentAmount: number;
  deadline?: string;
}

export interface Debt {
    id: string;
    name: string;
    totalAmount: number;
    amountPaid: number;
    interestRate: number;
    dueDate: string;
}

export interface Investment {
    id: string;
    name: string;
    initialValue: number;
    currentValue: number;
    type: 'Stocks' | 'Bonds' | 'Real Estate' | 'Other';
}

export interface FamilyMember {
  id: string;
  name: string;
  role: 'Admin' | 'Member' | 'Child';
  avatar: string;
}
