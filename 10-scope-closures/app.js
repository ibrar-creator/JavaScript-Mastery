
function createBankAccount(owner, initialBalance) {
  // Private variables
  let balance = initialBalance;
  let transactions = [];

  return {
    deposit(amount) {
      if (amount <= 0) {
        console.log("Invalid deposit amount");
        return;
      }

      balance += amount;
      transactions.push(`Deposited: ${amount}`);

      console.log(`Deposited Rs. ${amount}`);
    },

    withdraw(amount) {
      if (amount <= 0) {
        console.log("Invalid withdrawal amount");
        return;
      }

      if (amount > balance) {
        console.log("Insufficient balance");
        return;
      }

      balance -= amount;
      transactions.push(`Withdrawn: ${amount}`);

      console.log(`Withdrawn Rs. ${amount}`);
    },

    getBalance() {
      return balance;
    },

    getTransactions() {
      return [...transactions];
    },

    getOwner() {
      return owner;
    }
  };
}

// Create account
const account = createBankAccount("Ibrar", 10000);

// Perform transactions
console.log("Account Owner:", account.getOwner());

account.deposit(5000);
account.withdraw(2000);
account.withdraw(20000);

// Display account information
console.log("Current Balance:", account.getBalance());

console.log("Transactions:");
console.log(account.getTransactions());

// Private data test
console.log("Direct balance access:", account.balance);
