import { Component } from '@angular/core';
import { TransactionFormComponent } from './transaction-form/transaction-form';
import { TransactionHistoryComponent } from './transaction-history/transaction-history';

@Component({
  selector: 'app-root',
  imports: [TransactionFormComponent, TransactionHistoryComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  // TODO: Inject BankingService to display balance
}
