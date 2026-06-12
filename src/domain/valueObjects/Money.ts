export class Money {
  private cents: number;

  constructor(value: number) {
    if (value < 0) {
      throw new Error("O valor não pode ser negativo.");
    }

    this.cents = Math.round(value * 100);
  }

  public getValue(): number {
    return this.cents / 100;
  }

  public add(other: Money): Money {
    return new Money(this.getValue() + other.getValue());
  }

  public subtract(other: Money): Money {
    return new Money(this.getValue() - other.getValue());
  }

  public isGreaterThan(other: Money): boolean {
    return this.cents > other.cents;
  }
}