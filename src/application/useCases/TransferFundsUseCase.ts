import { Money } from "../../domain/valueObjects/Money";
import { Transaction } from "../../domain/entities/Transaction";
import { IAccountRepository } from "../../domain/repositories/IAccountRepository";
import { ITransactionRepository } from "../../domain/repositories/ITransactionRepository";

export class TransferFundsUseCase {
  constructor(
    private accountRepository: IAccountRepository,
    private transactionRepository: ITransactionRepository
  ) {}

  async execute(
    fromAccountId: string,
    toAccountId: string,
    amount: number
  ): Promise<void> {
    const fromAccount = await this.accountRepository.findById(fromAccountId);
    const toAccount = await this.accountRepository.findById(toAccountId);

    if (!fromAccount || !toAccount) {
      throw new Error("Conta não encontrada.");
    }

    const money = new Money(amount);

    // A regra de saldo fica na entidade Account
    fromAccount.debit(money);
    toAccount.credit(money);

    await this.accountRepository.save(fromAccount);
    await this.accountRepository.save(toAccount);

    await this.transactionRepository.save(
      new Transaction(fromAccountId, toAccountId, amount)
    );
  }
}