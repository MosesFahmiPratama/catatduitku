import { create } from "zustand";

import {
    deleteTransaction as deleteTx,
    getTransactionById,
    getTransactions,
    initializeDatabase,
    insertTransaction,
    updateTransaction as updateTx,
} from "@/services/db";
import { Transaction } from "@/types/transaction";

export type TransactionInput = Omit<Transaction, "id" | "createdAt">;

export interface TransactionsState {
    transactions: Transaction[];
    loading: boolean;
    loadTransactions: () => Promise<void>;
    getTransactionById: (id: number) => Promise<Transaction | null>;
    addTransaction: (
        transaction: TransactionInput,
    ) => Promise<Transaction | null>;
    updateTransaction: (transaction: Transaction) => Promise<void>;
    deleteTransaction: (transactionId: number) => Promise<void>;
}

export const useTransactionStore = create<TransactionsState>((set) => ({
    transactions: [],
    loading: true,
    loadTransactions: async () => {
        await initializeDatabase();
        const transactions = await getTransactions();
        set({ transactions, loading: false });
    },
    getTransactionById: async (id) => {
        await initializeDatabase();
        return getTransactionById(id);
    },
    addTransaction: async (transaction) => {
        const saved = await insertTransaction(transaction);
        const transactions = await getTransactions();
        set({ transactions });
        return saved;
    },
    updateTransaction: async (transaction) => {
        await updateTx(transaction);
        const transactions = await getTransactions();
        set({ transactions });
    },
    deleteTransaction: async (transactionId) => {
        await deleteTx(transactionId);
        const transactions = await getTransactions();
        set({ transactions });
    },
}));
