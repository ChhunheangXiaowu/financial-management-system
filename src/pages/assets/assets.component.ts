import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { CommonModule, CurrencyPipe, DatePipe, PercentPipe } from '@angular/common';
import { FinancialService } from '../../services/financial.service';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Debt, Investment } from '../../models/financial.model';

@Component({
  selector: 'app-assets',
  standalone: true,
  imports: [CommonModule, CurrencyPipe, DatePipe, PercentPipe, ReactiveFormsModule],
  templateUrl: './assets.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AssetsComponent {
  financialService = inject(FinancialService);
  isDebtModalOpen = signal(false);
  isInvestmentModalOpen = signal(false);
  
  debtForm;
  investmentForm;
  private fb: FormBuilder;

  constructor() {
    this.fb = inject(FormBuilder);
    this.debtForm = this.fb.group({
      name: ['', Validators.required],
      totalAmount: [null as number | null, [Validators.required, Validators.min(1)]],
      interestRate: [null as number | null, [Validators.required, Validators.min(0)]],
      dueDate: ['', Validators.required],
    });

    this.investmentForm = this.fb.group({
        name: ['', Validators.required],
        initialValue: [null as number | null, [Validators.required, Validators.min(1)]],
        type: ['Stocks' as const, Validators.required]
    });
  }

  debtsWithProgress = computed(() => {
    return this.financialService.debts().map(debt => {
        const remaining = debt.totalAmount - debt.amountPaid;
        const percentage = (debt.amountPaid / debt.totalAmount);
        return { ...debt, remaining, percentage };
    });
  });

  investmentsWithGrowth = computed(() => {
      return this.financialService.investments().map(inv => {
          const growth = inv.currentValue - inv.initialValue;
          const growthPercentage = (growth / inv.initialValue);
          return { ...inv, growth, growthPercentage };
      });
  });

  openDebtModal() {
    this.debtForm.reset();
    this.isDebtModalOpen.set(true);
  }
  closeDebtModal() { this.isDebtModalOpen.set(false); }

  openInvestmentModal() {
    this.investmentForm.reset({ type: 'Stocks' });
    this.isInvestmentModalOpen.set(true);
  }
  closeInvestmentModal() { this.isInvestmentModalOpen.set(false); }

  onDebtSubmit() {
    if (this.debtForm.valid) {
      const formValue = this.debtForm.getRawValue();
      const newDebt: Omit<Debt, 'id'> = {
        name: formValue.name!,
        totalAmount: formValue.totalAmount!,
        interestRate: formValue.interestRate!,
        dueDate: formValue.dueDate!,
        amountPaid: 0
      };
      this.financialService.addDebt(newDebt);
      this.closeDebtModal();
    }
  }

  onInvestmentSubmit() {
    if (this.investmentForm.valid) {
      const formValue = this.investmentForm.getRawValue();
      const newInvestment: Omit<Investment, 'id'> = {
        name: formValue.name!,
        initialValue: formValue.initialValue!,
        type: formValue.type!,
        currentValue: formValue.initialValue!
      };
      this.financialService.addInvestment(newInvestment);
      this.closeInvestmentModal();
    }
  }
}