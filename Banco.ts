class Account {
  constructor(public owner: string, public balance: number) {}

  deposit(amount: number): void {
    this.balance += amount;
    console.log(`${this.owner} depositó $${amount}. Nuevo saldo: $${this.balance}`);
  }

  withdraw(amount: number): void {
    if (amount > this.balance) {
      console.log("Fondos insuficientes.");
      return;
    }
    this.balance -= amount;
    console.log(`${this.owner} retiró $${amount}. Nuevo saldo: $${this.balance}`);
  }

  transfer(amount: number, target: Account): void {
    if (amount > this.balance) {
      console.log("Fondos insuficientes para transferir.");
      return;
    }
    this.balance -= amount;
    target.balance += amount;
    console.log(`${this.owner} transfirió $${amount} a ${target.owner}.`);
  }
}

// Ejemplo de uso
const cuenta1 = new Account("Matías", 1000);
const cuenta2 = new Account("Laura", 500);

cuenta1.deposit(200);
cuenta1.transfer(300, cuenta2);
cuenta2.withdraw(100);