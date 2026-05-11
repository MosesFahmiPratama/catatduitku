import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router";
import { useEffect, useMemo, useState } from "react";
import { Pressable, ScrollView, Switch, View } from "react-native";

import { ThemedText } from "@/components/themed-text";
import { ThemedView } from "@/components/themed-view";
import { useTheme } from "@/hooks/use-theme";
import { useTransactionStore } from "@/stores/transactions";
import { formatCurrency } from "@/utils/format";

function getMonthLabel(date: Date) {
    return date.toLocaleDateString("id-ID", { month: "short" });
}

export default function StatisticsScreen() {
    const router = useRouter();
    const theme = useTheme();
    const { transactions, loadTransactions } = useTransactionStore(
        (state: import("@/stores/transactions").TransactionsState) => ({
            transactions: state.transactions,
            loadTransactions: state.loadTransactions,
        }),
    );

    useEffect(() => {
        loadTransactions();
    }, [loadTransactions]);

    const [showIncome, setShowIncome] = useState(true);

    const monthData = useMemo(() => {
        const now = new Date();
        const months = Array.from({ length: 6 }).map((_, index) => {
            const month = new Date(
                now.getFullYear(),
                now.getMonth() - (5 - index),
                1,
            );
            return {
                key: `${month.getFullYear()}-${month.getMonth()}`,
                label: getMonthLabel(month),
                total: 0,
            };
        });

        transactions.forEach(
            (transaction: import("@/types/transaction").Transaction) => {
                const date = new Date(transaction.transactionDate);
                const monthKey = `${date.getFullYear()}-${date.getMonth()}`;
                const monthItem = months.find((item) => item.key === monthKey);
                if (monthItem && transaction.type === "expense") {
                    monthItem.total += transaction.amount;
                }
            },
        );

        return months;
    }, [transactions]);

    const incomeMonthData = useMemo(() => {
        const now = new Date();
        const months = Array.from({ length: 6 }).map((_, index) => {
            const month = new Date(
                now.getFullYear(),
                now.getMonth() - (5 - index),
                1,
            );
            return {
                key: `${month.getFullYear()}-${month.getMonth()}`,
                label: getMonthLabel(month),
                total: 0,
            };
        });

        transactions.forEach(
            (transaction: import("@/types/transaction").Transaction) => {
                const date = new Date(transaction.transactionDate);
                const monthKey = `${date.getFullYear()}-${date.getMonth()}`;
                const monthItem = months.find((item) => item.key === monthKey);
                if (monthItem && transaction.type === "income") {
                    monthItem.total += transaction.amount;
                }
            },
        );

        return months;
    }, [transactions]);

    const maxMonthlyExpense = useMemo(
        () => Math.max(...monthData.map((item) => item.total), 1),
        [monthData],
    );

    const maxMonthlyIncome = useMemo(
        () => Math.max(...incomeMonthData.map((item) => item.total), 1),
        [incomeMonthData],
    );

    const categoryTotals = useMemo(() => {
        return transactions
            .filter(
                (transaction: import("@/types/transaction").Transaction) =>
                    transaction.type === "expense",
            )
            .reduce<Record<string, number>>(
                (
                    acc: Record<string, number>,
                    item: import("@/types/transaction").Transaction,
                ) => {
                    acc[item.category] =
                        (acc[item.category] ?? 0) + item.amount;
                    return acc;
                },
                {},
            );
    }, [transactions]);

    const incomeCategoryTotals = useMemo(() => {
        return transactions
            .filter(
                (transaction: import("@/types/transaction").Transaction) =>
                    transaction.type === "income",
            )
            .reduce<Record<string, number>>(
                (
                    acc: Record<string, number>,
                    item: import("@/types/transaction").Transaction,
                ) => {
                    acc[item.category] =
                        (acc[item.category] ?? 0) + item.amount;
                    return acc;
                },
                {},
            );
    }, [transactions]);

    const activeMonthData = showIncome ? incomeMonthData : monthData;
    const activeMaxMonthly = showIncome ? maxMonthlyIncome : maxMonthlyExpense;
    const activeCategoryTotals = showIncome
        ? incomeCategoryTotals
        : categoryTotals;
    const activeSectionLabel = showIncome ? "Pemasukan" : "Pengeluaran";
    const activeChartColor = showIncome ? theme.accentSecondary : theme.accent;

    const expenseTotal = useMemo(
        () =>
            transactions
                .filter(
                    (transaction: import("@/types/transaction").Transaction) =>
                        transaction.type === "expense",
                )
                .reduce(
                    (
                        sum: number,
                        item: import("@/types/transaction").Transaction,
                    ) => sum + item.amount,
                    0,
                ),
        [transactions],
    );

    const incomeTotal = useMemo(
        () =>
            transactions
                .filter(
                    (transaction: import("@/types/transaction").Transaction) =>
                        transaction.type === "income",
                )
                .reduce(
                    (
                        sum: number,
                        item: import("@/types/transaction").Transaction,
                    ) => sum + item.amount,
                    0,
                ),
        [transactions],
    );

    return (
        <ThemedView style={{ flex: 1 }}>
            <LinearGradient
                colors={[theme.gradientFrom, theme.gradientTo]}
                className="absolute inset-0"
            />
            <ScrollView
                contentContainerStyle={{
                    padding: 24,
                    gap: 16,
                    minHeight: "100%",
                }}
                showsVerticalScrollIndicator={false}
                className="flex-1"
            >
                <View className="flex-row justify-between items-center">
                    <ThemedText type="subtitle">Statistik Bulanan</ThemedText>
                    <Pressable className="p-2" onPress={() => router.back()}>
                        <ThemedText type="linkPrimary">Dashboard</ThemedText>
                    </Pressable>
                </View>

                <View className="rounded-[24px] border p-6 gap-4 shadow-[0_14px_22px_rgba(0,0,0,0.08)]">
                    <View className="flex-row justify-between gap-3">
                        <View className="flex-1 gap-2">
                            <ThemedText type="smallBold">Pemasukan</ThemedText>
                            <ThemedText>
                                {formatCurrency(incomeTotal)}
                            </ThemedText>
                        </View>
                        <View className="flex-1 gap-2">
                            <ThemedText type="smallBold">
                                Pengeluaran
                            </ThemedText>
                            <ThemedText>
                                {formatCurrency(expenseTotal)}
                            </ThemedText>
                        </View>
                    </View>
                </View>

                <View
                    className="rounded-[20px] border p-4 gap-3"
                    style={{
                        borderColor: theme.border,
                        backgroundColor: theme.surface,
                    }}
                >
                    <ThemedText type="smallBold">Tampilkan</ThemedText>
                    <View className="flex-row justify-between items-center gap-3 mt-3">
                        <ThemedText type="small">Pengeluaran</ThemedText>
                        <Switch
                            trackColor={{
                                false: "rgba(148, 163, 184, 0.3)",
                                true: "rgba(124, 146, 255, 0.35)",
                            }}
                            thumbColor={
                                showIncome
                                    ? theme.accentSecondary
                                    : theme.accent
                            }
                            ios_backgroundColor="rgba(148, 163, 184, 0.3)"
                            onValueChange={setShowIncome}
                            value={showIncome}
                        />
                        <ThemedText type="small">Pemasukan</ThemedText>
                    </View>
                </View>

                <View
                    className="rounded-[20px] border p-4 gap-4"
                    style={{
                        borderColor: theme.border,
                        backgroundColor: theme.surface,
                    }}
                >
                    <ThemedText type="smallBold">
                        {activeSectionLabel} per bulan
                    </ThemedText>
                    {transactions.length ? (
                        <View className="mt-3 gap-3">
                            {activeMonthData.map((item) => {
                                const widthPercentage =
                                    activeMaxMonthly > 0
                                        ? (item.total / activeMaxMonthly) * 100
                                        : 0;

                                return (
                                    <View
                                        key={item.key}
                                        className="flex-row items-center gap-3"
                                    >
                                        <ThemedText className="w-10">
                                            {item.label}
                                        </ThemedText>
                                        <View className="flex-1 h-3 rounded-2xl bg-[rgba(148,163,184,0.18)] overflow-hidden">
                                            <View
                                                className="h-full rounded-2xl"
                                                style={{
                                                    width: `${widthPercentage}%`,
                                                    backgroundColor:
                                                        activeChartColor,
                                                }}
                                            />
                                        </View>
                                        <ThemedText className="w-20 text-right">
                                            {formatCurrency(item.total)}
                                        </ThemedText>
                                    </View>
                                );
                            })}
                        </View>
                    ) : (
                        <ThemedText type="small">
                            Tambahkan transaksi untuk melihat grafik.
                        </ThemedText>
                    )}
                </View>

                <View
                    className="rounded-[20px] border p-4 gap-4"
                    style={{
                        borderColor: theme.border,
                        backgroundColor: theme.surface,
                    }}
                >
                    <ThemedText type="smallBold">
                        {activeSectionLabel} berdasarkan kategori
                    </ThemedText>
                    {Object.entries(activeCategoryTotals ?? {}).length ? (
                        (
                            Object.entries(activeCategoryTotals ?? {}) as [
                                string,
                                number,
                            ][]
                        ).map(([category, total]) => (
                            <View
                                key={category}
                                className="flex-row justify-between py-3 border-b border-[rgba(148,163,184,0.2)]"
                            >
                                <View className="flex-1 mr-3">
                                    <ThemedText>{category}</ThemedText>
                                </View>
                                <ThemedText>{formatCurrency(total)}</ThemedText>
                            </View>
                        ))
                    ) : (
                        <ThemedText type="small">
                            Data kategori akan muncul setelah transaksi
                            {showIncome ? " pemasukan" : " pengeluaran"}{" "}
                            ditambahkan.
                        </ThemedText>
                    )}
                </View>
            </ScrollView>
        </ThemedView>
    );
}
