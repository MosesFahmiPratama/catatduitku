import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router";
import { useEffect, useMemo } from "react";
import { Dimensions, Pressable, ScrollView, View } from "react-native";

import { ThemedText } from "@/components/themed-text";
import { ThemedView } from "@/components/themed-view";
import { useTheme } from "@/hooks/use-theme";
import { useTransactionStore } from "@/stores/transactions";
import { formatCurrency, formatDate } from "@/utils/format";

const { width } = Dimensions.get("window");

export default function DashboardScreen() {
    const router = useRouter();
    const theme = useTheme();
    const { transactions, loading, loadTransactions } = useTransactionStore(
        (state: import("@/stores/transactions").TransactionsState) => ({
            transactions: state.transactions,
            loading: state.loading,
            loadTransactions: state.loadTransactions,
        }),
    );

    useEffect(() => {
        loadTransactions();
    }, [loadTransactions]);

    const totals = useMemo(() => {
        const income = transactions
            .filter(
                (item: import("@/types/transaction").Transaction) =>
                    item.type === "income",
            )
            .reduce(
                (
                    sum: number,
                    item: import("@/types/transaction").Transaction,
                ) => sum + item.amount,
                0,
            );
        const expense = transactions
            .filter(
                (item: import("@/types/transaction").Transaction) =>
                    item.type === "expense",
            )
            .reduce(
                (
                    sum: number,
                    item: import("@/types/transaction").Transaction,
                ) => sum + item.amount,
                0,
            );

        return {
            balance: income - expense,
            income,
            expense,
        };
    }, [transactions]);

    const recentTransactions = transactions.slice(0, 5);

    return (
        <ThemedView className="flex-1">
            <LinearGradient
                colors={[theme.gradientFrom, theme.gradientTo]}
                className="absolute inset-0"
                pointerEvents="none"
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
                    <View>
                        <ThemedText type="subtitle">CatatDuitKu</ThemedText>
                        <ThemedText type="small" themeColor="textSecondary">
                            Ringkasan keuangan harian Anda.
                        </ThemedText>
                    </View>
                </View>

                <View
                    className="rounded-[24px] border p-6 gap-6 shadow-[0_16px_24px_rgba(0,0,0,0.08)]"
                    style={{
                        backgroundColor: theme.backgroundElement,
                        borderColor: theme.border,
                    }}
                >
                    <ThemedText type="smallBold">Total Saldo</ThemedText>
                    <ThemedText type="title" className="mt-2.5">
                        {formatCurrency(totals.balance)}
                    </ThemedText>
                    <View className="flex-row justify-between gap-3">
                        <View className="flex-1 gap-3.5">
                            <ThemedText type="smallBold">Pemasukan</ThemedText>
                            <ThemedText>
                                {formatCurrency(totals.income)}
                            </ThemedText>
                        </View>
                        <View className="flex-1 gap-3.5">
                            <ThemedText type="smallBold">
                                Pengeluaran
                            </ThemedText>
                            <ThemedText>
                                {formatCurrency(totals.expense)}
                            </ThemedText>
                        </View>
                    </View>
                </View>

                <Pressable
                    className="rounded-[18px] py-4 items-center shadow-[0_12px_18px_rgba(0,0,0,0.16)]"
                    style={{
                        backgroundColor: theme.accent,
                    }}
                    onPress={() => router.push("/add")}
                >
                    <ThemedText type="smallBold" className="text-white">
                        Tambah Transaksi
                    </ThemedText>
                </Pressable>

                <View
                    className="rounded-[20px] border p-4.5 gap-4 shadow-[0_10px_18px_rgba(0,0,0,0.06)]"
                    style={{
                        width: width - 48,
                        borderColor: theme.border,
                        backgroundColor: theme.backgroundElement,
                    }}
                >
                    <ThemedText type="smallBold">Transaksi Terbaru</ThemedText>
                    {loading ? (
                        <ThemedText type="small">Memuat data...</ThemedText>
                    ) : recentTransactions.length ? (
                        recentTransactions.map(
                            (
                                item: import("@/types/transaction").Transaction,
                            ) => (
                                <Pressable
                                    key={item.id}
                                    className="flex-row justify-between items-center py-4 px-3.5 rounded-[16px]"
                                    style={{
                                        backgroundColor:
                                            theme.backgroundElement,
                                        borderColor: theme.border,
                                    }}
                                    onPress={() =>
                                        router.push(`/transaction/${item.id}`)
                                    }
                                >
                                    <View>
                                        <ThemedText type="smallBold">
                                            {item.category}
                                        </ThemedText>
                                        <ThemedText
                                            type="small"
                                            themeColor="textSecondary"
                                        >
                                            {formatDate(item.transactionDate)}
                                        </ThemedText>
                                    </View>
                                    <ThemedText
                                        type="smallBold"
                                        className={
                                            item.type === "income"
                                                ? "text-[#2E8B57]"
                                                : "text-[#D64545]"
                                        }
                                    >
                                        {item.type === "income" ? "+" : "-"}
                                        {formatCurrency(item.amount)}
                                    </ThemedText>
                                </Pressable>
                            ),
                        )
                    ) : (
                        <ThemedText type="small">
                            Belum ada transaksi. Tambahkan transaksi pertama
                            Anda sekarang.
                        </ThemedText>
                    )}
                </View>
            </ScrollView>
        </ThemedView>
    );
}
