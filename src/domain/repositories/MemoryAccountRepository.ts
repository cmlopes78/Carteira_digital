import { Account } from "../../domain/entities/Account";
import { IAccountRepository } from "../../domain/repositories/IAccountRepository";

export class MemoryAccountRepository implements IAccountRepository {
  private accounts: Account[] = [];

  async findById(id: string): Promise<Account | null> {
    return this.accounts.find(a => a.id === id) ?? null;
  }

  async save(account: Account): Promise<void> {
    const index = this.accounts.findIndex(a => a.id === account.id);

    if (index >= 0) {
      this.accounts[index] = account;
    } else {
      this.accounts.push(account);
    }
  }

  async findAll(): Promise<Account[]> {
    return this.accounts;
  }
}