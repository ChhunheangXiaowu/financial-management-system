import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { CommonModule, CurrencyPipe, DatePipe } from '@angular/common';
import { FinancialService } from '../../services/financial.service';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { SavingsGoal } from '../../models/financial.model';

@Component({
  selector: 'app-goals',
  standalone: true,
  imports: [CommonModule, CurrencyPipe, DatePipe, ReactiveFormsModule],
  templateUrl: './goals.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class GoalsComponent {
  financialService = inject(FinancialService);
  isModalOpen = signal(false);
  goalForm;
  private fb: FormBuilder;

  constructor() {
    this.fb = inject(FormBuilder);
    this.goalForm = this.fb.group({
      name: ['', Validators.required],
      targetAmount: [null as number | null, [Validators.required, Validators.min(1)]],
      deadline: [''],
    });
  }

  goalsWithProgress = computed(() => {
    return this.financialService.savingsGoals().map(goal => {
      const percentage = (goal.currentAmount / goal.targetAmount) * 100;
      return { ...goal, percentage };
    });
  });

  openModal() {
    this.goalForm.reset();
    this.isModalOpen.set(true);
  }

  closeModal() {
    this.isModalOpen.set(false);
  }

  onSubmit() {
    if (this.goalForm.valid) {
      const formValue = this.goalForm.getRawValue();
      const newGoal: Omit<SavingsGoal, 'id'> = {
        name: formValue.name!,
        targetAmount: formValue.targetAmount!,
        deadline: formValue.deadline || undefined,
        currentAmount: 0
      };
      this.financialService.addSavingsGoal(newGoal);
      this.closeModal();
    }
  }
}