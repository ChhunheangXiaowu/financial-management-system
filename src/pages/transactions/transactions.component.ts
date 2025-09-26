import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { CommonModule, CurrencyPipe, DatePipe } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { FinancialService } from '../../services/financial.service';
import { Transaction } from '../../models/financial.model';

@Component({
  selector: 'app-transactions',
  standalone: true,
  imports: [CommonModule, CurrencyPipe, DatePipe, ReactiveFormsModule],
  templateUrl: './transactions.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TransactionsComponent {
  financialService = inject(FinancialService);
  
  isModalOpen = signal(false);
  
  // FIX: Moved form initialization to the constructor to fix an issue with `inject(FormBuilder)` type inference.
  transactionForm;
  private fb: FormBuilder;

  constructor() {
    this.fb = inject(FormBuilder);
    this.transactionForm = this.fb.group({
      type: ['expense' as 'income' | 'expense', Validators.required],
      description: ['', Validators.required],
      amount: [null as number | null, [Validators.required, Validators.min(0.01)]],
      category: ['', Validators.required],
      date: [new Date().toISOString().split('T')[0], Validators.required],
      paymentMethod: ['Bank' as const],
    });
  }

  get isExpense() {
    return this.transactionForm.get('type')?.value === 'expense';
  }

  openModal() {
    this.transactionForm.reset({
        type: 'expense',
        date: new Date().toISOString().split('T')[0],
        paymentMethod: 'Bank'
    });
    this.isModalOpen.set(true);
  }

  closeModal() {
    this.isModalOpen.set(false);
  }

  onSubmit() {
    if (this.transactionForm.valid) {
      const formValue = this.transactionForm.getRawValue();
      const newTransaction: Omit<Transaction, 'id'> = {
        type: formValue.type!,
        description: formValue.description!,
        amount: formValue.amount!,
        category: formValue.category!,
        date: formValue.date!,
        paymentMethod: formValue.type === 'expense' ? formValue.paymentMethod! : undefined,
      };
      this.financialService.addTransaction(newTransaction);
      this.closeModal();
    }
  }
}
