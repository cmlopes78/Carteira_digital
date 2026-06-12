import { Money } from "../valueObjects/Money";

export class Account {
  constructor(
    public id: string,
    public document: string,
    private balance: Money = new Money(0)
  ) {}

  public credit(amount: Money): void {
    this.balance = this.balance.add(amount);
  }

  public debit(amount: Money): void {
    if (amount.isGreaterThan(this.balance)) {
      throw new Error("Saldo insuficiente.");
    }

    this.balance = this.balance.subtract(amount);
  }

  public getBalance(): number {
    return this.balance.getValue();
  }
}