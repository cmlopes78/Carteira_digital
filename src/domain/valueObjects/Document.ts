export class Document {
  constructor(private value: string) {
    if (value.length !== 11) {
      throw new Error("CPF deve conter 11 dígitos.");
    }
  }

  public getValue(): string {
    return this.value;
  }
}