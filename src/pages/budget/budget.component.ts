import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { CommonModule, CurrencyPipe } from '@angular/common';
import { FinancialService } from '../../services/financial.service';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Budget } from '../../models/financial.model';

@Component({
  selector: 'app-budget',
  standalone: true,
  imports: [CommonModule, CurrencyPipe, ReactiveFormsModule],
  templateUrl: './budget.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class BudgetComponent {
  financialService = inject(FinancialService);
  isModalOpen = signal(false);
  budgetForm;
  private fb: FormBuilder;

  constructor() {
    this.fb = inject(FormBuilder);
    this.budgetForm = this.fb.group({
      category: ['', Validators.required],
      limit: [null as number | null, [Validators.required, Validators.min(1)]],
    });
  }

  budgetStatus = computed(() => {
    const expenses = this.financialService.expenses();
    return this.financialService.budgets().map(budget => {
      const spent = expenses
        .filter(e => e.category === budget.category)
        .reduce((sum, e) => sum + e.amount, 0);
      const remaining = budget.limit - spent;
      const percentage = (spent / budget.limit) * 100;
      return { ...budget, spent, remaining, percentage };
    });
  });

  openModal() {
    this.budgetForm.reset();
    this.isModalOpen.set(true);
  }

  closeModal() {
    this.isModalOpen.set(false);
  }

  onSubmit() {
    if (this.budgetForm.valid) {
      const newBudget: Omit<Budget, 'id'> = this.budgetForm.getRawValue();
      this.financialService.addBudget(newBudget);
      this.closeModal();
    }
  }
}