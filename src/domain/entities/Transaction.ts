export class Transaction {
  constructor(
    public fromAccountId: string,
    public toAccountId: string,
    public amount: number,
    public createdAt: Date = new Date()
  ) {}
}