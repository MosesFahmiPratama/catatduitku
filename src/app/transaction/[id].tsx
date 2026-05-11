import Ionicons from "@expo/vector-icons/Ionicons";
import { LinearGradient } from "expo-linear-gradient";
import { useLocalSearchParams, useRouter } from "expo-router";
import { useEffect, useMemo, useState } from "react";
import { Alert, Pressable, ScrollView, TextInput, View } from "react-native";

import { ThemedText } from "@/components/themed-text";
import { ThemedView } from "@/components/themed-view";
import { useTheme } from "@/hooks/use-theme";
import { useTransactionStore } from "@/stores/transactions";
import { formatCurrency, formatDate } from "@/utils/format";

export default function TransactionDetailScreen() {
    const params = useLocalSearchParams();
    const router = useRouter();
    const theme = useTheme();
    const transactionId = Number(params.id as string);
    const transactions = useTransactionStore(
        (state: import("@/stores/transactions").TransactionsState) =>
            state.transactions,
    );
    const updateTransaction = useTransactionStore(
        (state: import("@/stores/transactions").TransactionsState) =>
            state.updateTransaction,
    );
    const deleteTransaction = useTransactionStore(
        (state: import("@/stores/transactions").TransactionsState) =>
            state.deleteTransaction,
    );

    const transaction = useMemo(
        () =>
            transactions.find(
                (item: import("@/types/transaction").Transaction) =>
                    item.id === transactionId,
            ) ?? null,
        [transactions, transactionId],
    );

    const [isEditing, setIsEditing] = useState(false);
    const [note, setNote] = useState("");
    const [category, setCategory] = useState("");
    const [amount, setAmount] = useState("");
    const [type, setType] = useState<"income" | "expense">("expense");

    useEffect(() => {
        if (transaction) {
            setNote(transaction.note ?? "");
            setCategory(transaction.category);
            setType(transaction.type);
            setAmount(String(transaction.amount));
        }
    }, [transaction]);

    if (!transaction) {
        return (
            <ThemedView className="flex-1">
                <LinearGradient
                    colors={[theme.gradientFrom, theme.gradientTo]}
                    className="absolute inset-0"
                />
                <View className="flex-1 justify-center items-center p-6">
                    <ThemedText type="subtitle">
                        Transaksi tidak ditemukan
                    </ThemedText>
                    <Pressable onPress={() => router.push("/(tabs)/index")}>
                        <ThemedText type="linkPrimary">
                            Kembali ke dashboard
                        </ThemedText>
                    </Pressable>
                </View>
            </ThemedView>
        );
    }

    async function handleSave() {
        if (!transaction) {
            return;
        }

        const parsedAmount = Number(amount.replace(/\D/g, ""));
        if (!parsedAmount || parsedAmount <= 0) {
            Alert.alert("Validasi gagal", "Masukkan nominal yang benar.");
            return;
        }

        await updateTransaction({
            ...transaction,
            amount: parsedAmount,
            note: note.trim(),
            category,
            type,
        });
        setIsEditing(false);
    }

    async function handleDelete() {
        Alert.alert(
            "Hapus transaksi",
            "Anda yakin ingin menghapus transaksi ini?",
            [
                { text: "Batal", style: "cancel" },
                {
                    text: "Hapus",
                    style: "destructive",
                    onPress: async () => {
                        if (!transaction) {
                            return;
                        }
                        await deleteTransaction(transaction.id);
                        router.replace("/(tabs)/index");
                    },
                },
            ],
        );
    }

    return (
        <ThemedView className="flex-1">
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
                    <ThemedText type="subtitle">Detail Transaksi</ThemedText>
                    <Pressable className="p-2" onPress={() => router.back()}>
                        <Ionicons name="close" size={24} color={theme.text} />
                    </Pressable>
                </View>

                <View
                    className="rounded-[20px] border p-4.5 gap-3.5 shadow-[0_10px_18px_rgba(0,0,0,0.06)]"
                    style={{
                        backgroundColor: theme.surface,
                        borderColor: theme.border,
                    }}
                >
                    <ThemedText type="smallBold">Tipe</ThemedText>
                    <View className="flex-row gap-3">
                        {(["income", "expense"] as const).map((value) => (
                            <Pressable
                                key={value}
                                className="py-3 px-4 rounded-[14px] border"
                                style={{
                                    backgroundColor:
                                        type === value
                                            ? theme.backgroundElement
                                            : "transparent",
                                }}
                                onPress={() => {
                                    setType(value);
                                    setIsEditing(true);
                                }}
                            >
                                <ThemedText>
                                    {value === "income"
                                        ? "Pemasukan"
                                        : "Pengeluaran"}
                                </ThemedText>
                            </Pressable>
                        ))}
                    </View>

                    <ThemedText type="smallBold" className="mt-2.5">
                        Nominal
                    </ThemedText>
                    <ThemedText>
                        {formatCurrency(transaction.amount)}
                    </ThemedText>

                    <ThemedText type="smallBold" className="mt-2.5">
                        Kategori
                    </ThemedText>
                    <ThemedText>{transaction.category}</ThemedText>

                    <ThemedText type="smallBold" className="mt-2.5">
                        Catatan
                    </ThemedText>
                    <ThemedText>{transaction.note || "-"}</ThemedText>

                    <ThemedText type="smallBold" className="mt-2.5">
                        Tanggal
                    </ThemedText>
                    <ThemedText>
                        {formatDate(transaction.transactionDate)}
                    </ThemedText>
                </View>

                {isEditing ? (
                    <View
                        className="rounded-[20px] border p-4.5 gap-3.5 shadow-[0_10px_18px_rgba(0,0,0,0.06)]"
                        style={{
                            backgroundColor: theme.surface,
                            borderColor: theme.border,
                        }}
                    >
                        <ThemedText type="smallBold">Ubah transaksi</ThemedText>
                        <TextInput
                            value={amount}
                            onChangeText={setAmount}
                            keyboardType="numeric"
                            placeholder="Nominal"
                            placeholderTextColor={theme.textSecondary}
                            className="border rounded-[16px] p-3.5 mt-2.5"
                            style={{
                                color: theme.text,
                                borderColor: theme.border,
                                backgroundColor: theme.backgroundElement,
                            }}
                        />
                        <TextInput
                            value={category}
                            onChangeText={setCategory}
                            placeholder="Kategori"
                            placeholderTextColor={theme.textSecondary}
                            className="border rounded-[16px] p-3.5 mt-2.5"
                            style={{
                                color: theme.text,
                                borderColor: theme.border,
                                backgroundColor: theme.backgroundElement,
                            }}
                        />
                        <TextInput
                            value={note}
                            onChangeText={setNote}
                            placeholder="Catatan"
                            placeholderTextColor={theme.textSecondary}
                            className="border rounded-[16px] p-3.5 mt-2.5"
                            style={{
                                color: theme.text,
                                borderColor: theme.border,
                                backgroundColor: theme.backgroundElement,
                            }}
                        />
                        <Pressable
                            className="flex-1 items-center justify-center rounded-[16px] py-3.5"
                            style={{
                                backgroundColor: theme.accent,
                            }}
                            onPress={handleSave}
                        >
                            <View className="flex-row items-center gap-2">
                                <Ionicons
                                    name="checkmark"
                                    size={18}
                                    color="white"
                                />
                                <ThemedText
                                    type="smallBold"
                                    className="text-white"
                                >
                                    Simpan perubahan
                                </ThemedText>
                            </View>
                        </Pressable>
                    </View>
                ) : (
                    <View
                        className="flex-row gap-3 border rounded-[18px] p-4"
                        style={{
                            borderColor: theme.border,
                        }}
                    >
                        <Pressable
                            className="flex-1 items-center justify-center rounded-[16px] py-3.5"
                            style={{
                                backgroundColor: theme.backgroundElement,
                            }}
                            onPress={() => setIsEditing(true)}
                        >
                            <View className="flex-row items-center gap-2">
                                <Ionicons
                                    name="pencil"
                                    size={18}
                                    color={theme.text}
                                />
                                <ThemedText type="smallBold">Edit</ThemedText>
                            </View>
                        </Pressable>
                        <Pressable
                            className="flex-1 items-center justify-center rounded-[16px] py-3.5"
                            style={{
                                borderColor: theme.border,
                            }}
                            onPress={handleDelete}
                        >
                            <View className="flex-row items-center gap-2">
                                <Ionicons
                                    name="trash"
                                    size={18}
                                    color={theme.text}
                                />
                                <ThemedText type="smallBold">Hapus</ThemedText>
                            </View>
                        </Pressable>
                    </View>
                )}
            </ScrollView>
        </ThemedView>
    );
}
