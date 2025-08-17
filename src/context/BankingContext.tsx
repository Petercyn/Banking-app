import React, { createContext, useContext, useState, ReactNode } from "react";

type Transaction = {
  id: string;
  description: string;
  amount: number;
  type: "credit" | "debit";
  date: string;
  category: string;
};

type BankingContextType = {
  balance: number;
  transactions: Transaction[];
  addTransaction: (transaction: Omit<Transaction, "id" | "date">) => void;
  updateBalance: (amount: number) => void;
};

const BankingContext = createContext<BankingContextType | undefined>(undefined);

const initialTransactions: Transaction[] = [
  {
    id: "1",
    description: "Salary Deposit",
    amount: 3500.0,
    type: "credit",
    date: "Today",
    category: "Salary",
  },
  {
    id: "2",
    description: "Grocery Store",
    amount: 85.5,
    type: "debit",
    date: "Yesterday",
    category: "Food",
  },
  {
    id: "3",
    description: "Gas Station",
    amount: 45.0,
    type: "debit",
    date: "2 days ago",
    category: "Transport",
  },
  {
    id: "4",
    description: "Freelance Payment",
    amount: 250.0,
    type: "credit",
    date: "3 days ago",
    category: "Income",
  },
  {
    id: "5",
    description: "Netflix Subscription",
    amount: 15.99,
    type: "debit",
    date: "1 week ago",
    category: "Entertainment",
  },
];

export function BankingProvider({ children }: { children: ReactNode }) {
  const [balance, setBalance] = useState(24562.0);
  const [transactions, setTransactions] =
    useState<Transaction[]>(initialTransactions);

  const addTransaction = (transaction: Omit<Transaction, "id" | "date">) => {
    const newTransaction: Transaction = {
      ...transaction,
      id: Date.now().toString(),
      date: "Today",
    };

    setTransactions((prev) => [newTransaction, ...prev]);
  };

  const updateBalance = (amount: number) => {
    setBalance((prev) => prev - amount);
  };

  return (
    <BankingContext.Provider
      value={{
        balance,
        transactions,
        addTransaction,
        updateBalance,
      }}
    >
      {children}
    </BankingContext.Provider>
  );
}

export function useBanking() {
  const context = useContext(BankingContext);
  if (context === undefined) {
    throw new Error("useBanking must be used within a BankingProvider");
  }
  return context;
}
