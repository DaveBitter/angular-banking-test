# Angular Banking Transaction Challenge

## 🎯 The Challenge

**Scenario:** You're building a personal banking transaction manager for a client. They need a simple web app to track their account balance and transaction history.

**Time Limit:** 60 minutes

**Tech Requirements:** Angular 18+ with Signals (no NgRx needed)

---

## 📋 Requirements

### Core Functionality (Must Have)

#### Account Balance Display
- Show current balance prominently
- Update in real-time as transactions are added

#### Transaction Form
- Add deposits and withdrawals
- Fields: Transaction type, Amount, Description
- Basic validation (positive amounts, required fields)

#### Transaction History
- Display all transactions in a list
- Show: Type, Amount, Description, Timestamp
- Most recent transactions first

### Business Rules
- ✅ Starting balance: $1,000
- ✅ Cannot withdraw more than current balance
- ✅ All amounts must be positive numbers
- ✅ Description is required for all transactions

### Bonus Features (Nice to Have)
- Filter transactions by type (deposit/withdrawal)
- Running balance for each transaction
- Transaction totals (total deposits, total withdrawals)
- Basic styling to make it look professional

---

## 🏗️ How to Build It

### Step 1: Get Started (5 minutes)
The project is already set up with:
- ✅ Transaction model (`src/app/models/transaction.model.ts`)
- ✅ Banking service skeleton (`src/app/services/banking.service.ts`)
- ✅ Transaction form component (`src/app/transaction-form/`)
- ✅ Transaction history component (`src/app/transaction-history/`)
- ✅ Basic styling structure

Start the development server:
```bash
npm start
```

### Step 2: Implement the Banking Service (15 minutes)

In `src/app/services/banking.service.ts`, implement:

**Required:**
- Create a signal for balance (starting at 1000)
- Create a signal for transactions array
- Implement `deposit(amount, description)` method
- Implement `withdraw(amount, description)` method
  - Check for sufficient funds
  - Throw error if insufficient

**Bonus:**
- Add computed signals for `totalDeposits` and `totalWithdrawals`

**Hints:**
- Use `signal()` to create writable signals
- Use `.asReadonly()` for public signals
- Use `.update()` to modify signal values
- Use `computed()` for derived values

### Step 3: Build the Transaction Form (15 minutes)

In `src/app/transaction-form/`, implement:

**Required:**
- Inject `FormBuilder` and `BankingService`
- Create reactive form with fields:
  - `type`: 'deposit' or 'withdrawal' (radio buttons)
  - `amount`: number (min: 0.01, required)
  - `description`: string (required)
- Implement `onSubmit()`:
  - Call service deposit/withdraw methods
  - Reset form after success
  - Handle and display errors

**Hints:**
- Import `ReactiveFormsModule` in component imports
- Use `Validators.required` and `Validators.min(0.01)`
- Use try/catch for error handling
- Remember to use the non-null assertion operator (!) when you know values exist

### Step 4: Create Transaction History (10 minutes)

In `src/app/transaction-history/`, implement:

**Required:**
- Inject `BankingService`
- Display list of transactions using `@for`
- Show empty state when no transactions
- Display transaction details (type, amount, description, timestamp)

**Bonus:**
- Display total deposits and withdrawals
- Color-code deposits (green) and withdrawals (red)
- Format currency to 2 decimal places

**Hints:**
- Access signals as functions: `bankingService.transactions()`
- Use `@if` and `@for` control flow syntax
- Use `date` pipe for timestamps: `{{ transaction.timestamp | date:'short' }}`
- Use `titlecase` pipe for transaction type

### Step 5: Connect to App Component (10 minutes)

In `src/app/app.ts`:
- Inject `BankingService`
- Display current balance in template
- Format balance with `.toFixed(2)`

**Hint:**
- The components are already imported and added to the template
- Just inject the service and update the balance display

### Step 6: Polish & Test (10 minutes)

**Test these scenarios:**
1. ✅ Deposit money - balance increases
2. ✅ Withdraw money - balance decreases
3. ✅ Try to withdraw more than balance - shows error
4. ✅ Submit empty form - button should be disabled
5. ✅ Transactions appear in history most recent first
6. ✅ Balance shows 2 decimal places

**Optional polish:**
- Improve styling in the CSS files
- Add loading states
- Add animations
- Improve form UX

---

## 🎯 Evaluation Criteria

**Technical Skills (40%)**
- Proper use of Angular Signals
- Clean component architecture
- Form handling and validation
- Service implementation

**Problem Solving (30%)**
- Handles business rules correctly
- Error handling implementation
- Edge case consideration

**Code Quality (20%)**
- Clean, readable code
- Proper TypeScript usage
- Component organization

**Time Management (10%)**
- Delivers working solution within time limit
- Prioritizes core features appropriately

---

## 💡 Hints for Success

1. **Start Simple:** Get basic deposit/withdrawal working first
2. **Use Signals:** Remember they're functions - `balance()` not `balance`
3. **Test Early:** Check in browser frequently
4. **Handle Errors:** Try to withdraw more than balance to test validation
5. **Think Banking:** Currency should show 2 decimal places

## Common Gotchas

- ⚠️ Don't forget to import `ReactiveFormsModule` in your form component
- ⚠️ Remember to make components standalone (already done)
- ⚠️ Use `update()` not direct mutation for signals
- ⚠️ Handle the overdraft case properly
- ⚠️ Signals are accessed as functions: `balance()` not `balance`

---

## 📁 Project Structure

```
src/app/
├── models/
│   └── transaction.model.ts       ✅ Complete
├── services/
│   └── banking.service.ts         🔨 TO IMPLEMENT
├── transaction-form/
│   ├── transaction-form.ts        🔨 TO IMPLEMENT
│   ├── transaction-form.html      🔨 TO IMPLEMENT
│   └── transaction-form.css       💄 Optional styling
├── transaction-history/
│   ├── transaction-history.ts     🔨 TO IMPLEMENT
│   ├── transaction-history.html   🔨 TO IMPLEMENT
│   └── transaction-history.css    💄 Optional styling
└── app.ts                         🔨 TO IMPLEMENT
```

---

## Getting Started

1. Install dependencies (if not already done):
```bash
npm install
```

2. Start development server:
```bash
npm start
```

3. Open browser to `http://localhost:4200`

4. Start coding! Begin with the `BankingService` and work your way up.

---

## Good Luck! 🚀

Focus on getting the core functionality working first, then add polish if time permits. The goal is a working application that demonstrates your Angular skills and problem-solving ability.

