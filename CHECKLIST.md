# Implementation Checklist

Use this checklist to track your progress during the 60-minute challenge.

## Core Features (Must Have)

### Banking Service (`src/app/services/banking.service.ts`)
- [ ] Create `_balance` signal starting at 1000
- [ ] Create `_transactions` signal as empty array
- [ ] Expose readonly signals for components
- [ ] Implement `deposit(amount, description)` method
- [ ] Implement `withdraw(amount, description)` method
- [ ] Add overdraft validation in withdraw
- [ ] Generate unique IDs for transactions (crypto.randomUUID())

### Transaction Form (`src/app/transaction-form/`)
- [ ] Inject FormBuilder and BankingService
- [ ] Create reactive form with 3 fields (type, amount, description)
- [ ] Add validators (required, min amount)
- [ ] Implement onSubmit() method
- [ ] Call appropriate service method (deposit/withdraw)
- [ ] Handle and display errors
- [ ] Reset form after successful submission
- [ ] Disable submit button when form invalid

### Transaction History (`src/app/transaction-history/`)
- [ ] Inject BankingService
- [ ] Display list of transactions using @for
- [ ] Show empty state when no transactions
- [ ] Display: type, amount, description, timestamp
- [ ] Format currency to 2 decimal places
- [ ] Format timestamp using date pipe

### App Component (`src/app/app.ts`)
- [ ] Inject BankingService
- [ ] Display current balance
- [ ] Format balance to 2 decimal places

## Testing
- [ ] Start dev server and verify app loads
- [ ] Test deposit - balance increases
- [ ] Test withdrawal - balance decreases
- [ ] Test overdraft - shows error message
- [ ] Test form validation - button disabled when invalid
- [ ] Test transactions appear in history
- [ ] Verify most recent transaction shows first

## Bonus Features (If Time Permits)
- [ ] Add computed signal for totalDeposits
- [ ] Add computed signal for totalWithdrawals
- [ ] Display totals in transaction history
- [ ] Color-code deposits (green) and withdrawals (red)
- [ ] Improve styling
- [ ] Add filter by transaction type
- [ ] Show running balance for each transaction

## Final Check
- [ ] No console errors
- [ ] No linter errors
- [ ] All required features working
- [ ] Code is clean and readable

---

**Tip:** Focus on getting core features working first. You can always improve styling and add bonuses if time permits!

