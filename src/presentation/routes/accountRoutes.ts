import { Router } from "express";
import { Account } from "../../domain/entities/Account";
import { Money } from "../../domain/valueObjects/Money";

const router = Router();

const accounts: Account[] = [];

router.get("/transfer/:fromId/:toId/:value", (req, res) => {
  const { fromId, toId, value } = req.params;

  const fromAccount = accounts.find(acc => acc.id === fromId);
  const toAccount = accounts.find(acc => acc.id === toId);

  if (!fromAccount) {
    return res.status(404).json({
      mensagem: "Conta de origem não encontrada."
    });
  }

  if (!toAccount) {
    return res.status(404).json({
      mensagem: "Conta de destino não encontrada."
    });
  }

  try {
    const amount = new Money(Number(value));

    fromAccount.debit(amount);
    toAccount.credit(amount);

    res.json({
      mensagem: "Transferência realizada com sucesso!",
      origem: {
        id: fromAccount.id,
        saldo: fromAccount.getBalance()
      },
      destino: {
        id: toAccount.id,
        saldo: toAccount.getBalance()
      }
    });
  } catch (error) {
    res.status(400).json({
      mensagem:
        error instanceof Error ? error.message : "Erro na transferência."
    });
  }
});

router.get("/withdraw/:id/:value", (req, res) => {
  const { id, value } = req.params;

  const account = accounts.find(acc => acc.id === id);

  if (!account) {
    return res.status(404).json({
      mensagem: "Conta não encontrada."
    });
  }

  try {
    account.debit(new Money(Number(value)));

    res.json({
      mensagem: "Saque realizado com sucesso!",
      saldo: account.getBalance()
    });
  } catch (error) {
    res.status(400).json({
      mensagem: error instanceof Error ? error.message : "Erro ao sacar."
    });
  }
});

router.get("/deposit/:id/:value", (req, res) => {
  const { id, value } = req.params;

  const account = accounts.find(acc => acc.id === id);

  if (!account) {
    return res.status(404).json({
      mensagem: "Conta não encontrada."
    });
  }

  account.credit(new Money(Number(value)));

  res.json({
    mensagem: "Depósito realizado com sucesso!",
    saldo: account.getBalance()
  });
});

// Listar todas as contas
router.get("/accounts", (req, res) => {
  const resultado = accounts.map(account => ({
    id: account.id,
    document: account.document,
    saldo: account.getBalance()
  }));

  res.json(resultado);
});

// Criar uma conta
router.get("/create-account/:cpf", (req, res) => {
  const { cpf } = req.params;

  const account = new Account(
    Date.now().toString(),
    cpf
  );

  accounts.push(account);

  res.json({
    mensagem: "Conta criada com sucesso!",
    conta: account
  });
});

export default router;