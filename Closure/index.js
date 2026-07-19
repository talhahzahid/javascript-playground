function createBankAccount (initialBalance) {
  let balance = initialBalance;

  return {
    deposit (amount) {
      balance += amount;
    },
    withdraw (amount) {
      if (amount <= balance) {
        balance -= amount;
      }
    },
    getBalance () {
      return balance;
    },
  };
}

const account = createBankAccount (100);

account.deposit (50);
account.withdraw (30);

console.log (account.getBalance ()); // 120
console.log (account.balance); // undefined (private)

