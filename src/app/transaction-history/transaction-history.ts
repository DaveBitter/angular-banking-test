import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-transaction-history',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './transaction-history.html',
  styleUrl: './transaction-history.css'
})
export class TransactionHistoryComponent {
  // TODO: Implement the transaction history
  // - Inject BankingService
  // - Display list of transactions
  // - Show most recent first
  // - Display totals (bonus)
}
