import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { FinancialService } from '../../services/financial.service';
import { FamilyMember } from '../../models/financial.model';

@Component({
  selector: 'app-settings',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './settings.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SettingsComponent {
    
    financialService = inject(FinancialService);
    isModalOpen = signal(false);
    fb = new FormBuilder();

    settingsForm = this.fb.group({
        currency: ['USD'],
        language: ['English'],
        lowBalanceAlert: [true],
        overspendingAlert: [true],
        billDueAlert: [true],
    });

    familyMemberForm = this.fb.group({
        name: ['', Validators.required],
        role: ['Member' as 'Admin' | 'Member' | 'Child', Validators.required]
    });


    saveSettings() {
        console.log('Settings saved:', this.settingsForm.value);
        // In a real app, this would call a service to save the settings.
    }

    openModal() {
        this.familyMemberForm.reset({ role: 'Member' });
        this.isModalOpen.set(true);
    }

    closeModal() {
        this.isModalOpen.set(false);
    }

    onFamilyMemberSubmit() {
        if(this.familyMemberForm.valid) {
            this.financialService.addFamilyMember(this.familyMemberForm.getRawValue() as Omit<FamilyMember, 'id' | 'avatar'>);
            this.closeModal();
        }
    }
}
