import { Component } from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-transaction-form',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './transaction-form.html',
  styleUrl: './transaction-form.css'
})
export class TransactionFormComponent {
  // TODO: Implement the transaction form
  // - Inject FormBuilder and BankingService
  // - Create a reactive form with type, amount, and description fields
  // - Add validation (positive amounts, required fields)
  // - Implement onSubmit() to call deposit/withdraw on the service
  // - Handle insufficient funds errors
}
