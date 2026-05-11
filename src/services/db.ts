import * as SQLite from "expo-sqlite";

import { Transaction } from "@/types/transaction";

const database = SQLite.openDatabaseSync("catatduitku.db");

function runSql<T = any>(sql: string, params: any[] = []): Promise<T> {
    return new Promise((resolve, reject) => {
        try {
            const result = database.runSync(sql, ...params);
            resolve(result as unknown as T);
        } catch (error) {
            reject(error);
        }
    });
}

function getAllSql<T = any>(sql: string, params: any[] = []): Promise<T[]> {
    return new Promise((resolve, reject) => {
        try {
            const rows = database.getAllSync<T>(sql, ...params);
            resolve(rows);
        } catch (error) {
            reject(error);
        }
    });
}

function getFirstSql<T = any>(
    sql: string,
    params: any[] = [],
): Promise<T | null> {
    return new Promise((resolve, reject) => {
        try {
            const row = database.getFirstSync<T>(sql, ...params);
            resolve(row ?? null);
        } catch (error) {
            reject(error);
        }
    });
}

export async function initializeDatabase() {
    await runSql<any>(
        `CREATE TABLE IF NOT EXISTS transactions (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      type TEXT NOT NULL,
      amount REAL NOT NULL,
      category TEXT NOT NULL,
      note TEXT,
      transaction_date TEXT NOT NULL,
      created_at TEXT NOT NULL
    );`,
    );
}

export async function getTransactions(): Promise<Transaction[]> {
    const rows = await getAllSql<any>(
        "SELECT * FROM transactions ORDER BY transaction_date DESC, created_at DESC",
    );

    if (!Array.isArray(rows)) {
        return [];
    }

    return rows.map((item: any) => ({
        id: item.id,
        type: item.type,
        amount: Number(item.amount),
        category: item.category,
        note: item.note,
        transactionDate: item.transaction_date,
        createdAt: item.created_at,
    }));
}

export async function getTransactionById(
    id: number,
): Promise<Transaction | null> {
    const item = await getFirstSql<any>(
        "SELECT * FROM transactions WHERE id = ? LIMIT 1",
        [id],
    );

    if (!item) {
        return null;
    }

    return {
        id: item.id,
        type: item.type,
        amount: Number(item.amount),
        category: item.category,
        note: item.note,
        transactionDate: item.transaction_date,
        createdAt: item.created_at,
    };
}

export async function insertTransaction(
    transaction: Omit<Transaction, "id" | "createdAt">,
): Promise<Transaction> {
    if (
        !transaction.type ||
        !transaction.category ||
        transaction.amount === undefined ||
        transaction.amount === null
    ) {
        throw new Error("Transaction type, category, and amount are required");
    }

    const createdAt = new Date().toISOString();
    const transactionDate =
        transaction.transactionDate || new Date().toISOString();

    const insertResult = await runSql<any>(
        `INSERT INTO transactions (type, amount, category, note, transaction_date, created_at)
     VALUES (?, ?, ?, ?, ?, ?)`,
        [
            transaction.type,
            transaction.amount,
            transaction.category,
            transaction.note ?? "",
            transactionDate,
            createdAt,
        ],
    );
    const insertId = Number(insertResult?.lastInsertRowId ?? 1);

    return {
        id: insertId,
        ...transaction,
        transactionDate,
        createdAt,
    };
}

export async function updateTransaction(
    transaction: Transaction,
): Promise<void> {
    await runSql<any>(
        `UPDATE transactions
     SET type = ?, amount = ?, category = ?, note = ?, transaction_date = ?
     WHERE id = ?`,
        [
            transaction.type,
            transaction.amount,
            transaction.category,
            transaction.note ?? "",
            transaction.transactionDate,
            transaction.id,
        ],
    );
}

export async function deleteTransaction(id: number): Promise<void> {
    await runSql<any>("DELETE FROM transactions WHERE id = ?", [id]);
}
