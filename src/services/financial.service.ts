import { Injectable, signal, computed } from '@angular/core';
import { Transaction, Budget, SavingsGoal, Debt, Investment, FamilyMember } from '../models/financial.model';

@Injectable({ providedIn: 'root' })
export class FinancialService {
  transactions = signal<Transaction[]>([]);

  budgets = signal<Budget[]>([]);

  savingsGoals = signal<SavingsGoal[]>([]);

  debts = signal<Debt[]>([]);

  investments = signal<Investment[]>([]);
  
  familyMembers = signal<FamilyMember[]>([]);

  income = computed(() => this.transactions().filter(t => t.type === 'income'));
  expenses = computed(() => this.transactions().filter(t => t.type === 'expense'));
  
  totalIncome = computed(() => this.income().reduce((sum, t) => sum + t.amount, 0));
  totalExpenses = computed(() => this.expenses().reduce((sum, t) => sum + t.amount, 0));
  balance = computed(() => this.totalIncome() - this.totalExpenses());
  totalDebts = computed(() => this.debts().reduce((sum, d) => sum + (d.totalAmount - d.amountPaid), 0));
  totalSavings = computed(() => this.savingsGoals().reduce((sum, s) => sum + s.currentAmount, 0));
  totalInvestments = computed(() => this.investments().reduce((sum, i) => sum + i.currentValue, 0));
  
  expenseCategories = computed(() => [...new Set(this.expenses().map(e => e.category))]);

  addTransaction(transaction: Omit<Transaction, 'id'>) {
    this.transactions.update(transactions => [...transactions, { ...transaction, id: crypto.randomUUID() }]);
  }

  addBudget(budget: Omit<Budget, 'id'>) {
    this.budgets.update(budgets => [...budgets, { ...budget, id: crypto.randomUUID() }]);
  }

  addSavingsGoal(goal: Omit<SavingsGoal, 'id'>) {
    this.savingsGoals.update(goals => [...goals, { ...goal, id: crypto.randomUUID() }]);
  }

  addDebt(debt: Omit<Debt, 'id'>) {
    this.debts.update(debts => [...debts, { ...debt, id: crypto.randomUUID() }]);
  }

  addInvestment(investment: Omit<Investment, 'id'>) {
    this.investments.update(investments => [...investments, { ...investment, id: crypto.randomUUID() }]);
  }

  addFamilyMember(member: Omit<FamilyMember, 'id' | 'avatar'>) {
    this.familyMembers.update(members => [
        ...members, 
        { 
            ...member, 
            id: crypto.randomUUID(),
            avatar: `https://picsum.photos/100/100?random=${Math.floor(Math.random() * 1000)}`
        }
    ]);
  }
}
