export type TransactionType = "income" | "expense";

export interface Transaction {
    id: number;
    type: TransactionType;
    amount: number;
    category: string;
    note?: string;
    transactionDate: string;
    createdAt: string;
}
