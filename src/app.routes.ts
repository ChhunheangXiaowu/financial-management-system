import { Routes } from '@angular/router';

export const APP_ROUTES: Routes = [
  {
    path: '',
    redirectTo: 'dashboard',
    pathMatch: 'full',
  },
  {
    path: 'dashboard',
    loadComponent: () =>
      import('./pages/dashboard/dashboard.component').then(
        (m) => m.DashboardComponent
      ),
    data: { title: 'Dashboard' },
  },
  {
    path: 'transactions',
    loadComponent: () =>
      import('./pages/transactions/transactions.component').then(
        (m) => m.TransactionsComponent
      ),
    data: { title: 'Income & Expenses' },
  },
  {
    path: 'budget',
    loadComponent: () =>
      import('./pages/budget/budget.component').then(
        (m) => m.BudgetComponent
      ),
    data: { title: 'Budgeting' },
  },
  {
    path: 'goals',
    loadComponent: () =>
      import('./pages/goals/goals.component').then(
        (m) => m.GoalsComponent
      ),
    data: { title: 'Savings & Goals' },
  },
    {
    path: 'assets',
    loadComponent: () =>
      import('./pages/assets/assets.component').then(
        (m) => m.AssetsComponent
      ),
    data: { title: 'Debts & Investments' },
  },
  {
    path: 'reports',
    loadComponent: () =>
      import('./pages/reports/reports.component').then(
        (m) => m.ReportsComponent
      ),
    data: { title: 'Reports & Analytics' },
  },
  {
    path: 'settings',
    loadComponent: () =>
      import('./pages/settings/settings.component').then(
        (m) => m.SettingsComponent
      ),
    data: { title: 'Settings' },
  },
];
