import Ionicons from "@expo/vector-icons/Ionicons";
import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router";
import { useEffect, useState } from "react";
import { Alert, Pressable, ScrollView, TextInput, View } from "react-native";

import { ThemedText } from "@/components/themed-text";
import { ThemedView } from "@/components/themed-view";
import { categoriesByType } from "@/constants/transactions";
import { useTheme } from "@/hooks/use-theme";
import { useTransactionStore } from "@/stores/transactions";
import { formatDate } from "@/utils/format";

export default function AddTransactionScreen() {
    const router = useRouter();
    const theme = useTheme();
    const addTransaction = useTransactionStore(
        (state: import("@/stores/transactions").TransactionsState) =>
            state.addTransaction,
    );

    const [type, setType] = useState<"income" | "expense">("expense");
    const [amount, setAmount] = useState("");
    const [category, setCategory] = useState<string>(
        categoriesByType.expense[0],
    );
    const [note, setNote] = useState("");
    const [date, setDate] = useState(new Date().toISOString().slice(0, 10));

    useEffect(() => {
        setCategory(categoriesByType[type][0]);
    }, [type]);

    async function handleSubmit() {
        const parsedAmount = Number(amount.replace(/\D/g, ""));

        if (!parsedAmount || parsedAmount <= 0) {
            Alert.alert("Validasi gagal", "Masukkan nominal yang benar.");
            return;
        }

        if (!category) {
            Alert.alert("Validasi gagal", "Pilih kategori transaksi.");
            return;
        }

        await addTransaction({
            type,
            amount: parsedAmount,
            category,
            note: note.trim(),
            transactionDate: new Date(date).toISOString(),
        });

        router.back();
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
                    <ThemedText type="subtitle">Tambah Transaksi</ThemedText>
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
                                onPress={() => setType(value)}
                            >
                                <ThemedText>
                                    {value === "income"
                                        ? "Pemasukan"
                                        : "Pengeluaran"}
                                </ThemedText>
                            </Pressable>
                        ))}
                    </View>
                </View>

                <View
                    className="rounded-[20px] border p-4.5 gap-3.5 shadow-[0_10px_18px_rgba(0,0,0,0.06)]"
                    style={{
                        backgroundColor: theme.surface,
                        borderColor: theme.border,
                    }}
                >
                    <ThemedText type="smallBold">Nominal</ThemedText>
                    <TextInput
                        keyboardType="numeric"
                        value={amount}
                        onChangeText={setAmount}
                        placeholder="Contoh: 75000"
                        placeholderTextColor={theme.textSecondary}
                        className="border rounded-[16px] p-3.5 mt-2.5"
                        style={{
                            color: theme.text,
                            borderColor: theme.border,
                            backgroundColor: theme.backgroundElement,
                        }}
                    />
                </View>

                <View
                    className="rounded-[20px] border p-4.5 gap-3.5 shadow-[0_10px_18px_rgba(0,0,0,0.06)]"
                    style={{
                        backgroundColor: theme.surface,
                        borderColor: theme.border,
                    }}
                >
                    <ThemedText type="smallBold">Kategori</ThemedText>
                    <View className="flex-wrap flex-row gap-2.5">
                        {categoriesByType[type].map((option) => (
                            <Pressable
                                key={option}
                                className="py-2.5 px-3.5 rounded-[14px] border"
                                style={{
                                    backgroundColor:
                                        category === option
                                            ? theme.backgroundElement
                                            : theme.background,
                                    borderColor:
                                        category === option
                                            ? theme.accent
                                            : "transparent",
                                }}
                                onPress={() => setCategory(option)}
                            >
                                <ThemedText
                                    type={
                                        category === option
                                            ? "smallBold"
                                            : "default"
                                    }
                                >
                                    {option}
                                </ThemedText>
                            </Pressable>
                        ))}
                    </View>
                </View>

                <View
                    className="rounded-[20px] border p-4.5 gap-3.5 shadow-[0_10px_18px_rgba(0,0,0,0.06)]"
                    style={{
                        backgroundColor: theme.surface,
                        borderColor: theme.border,
                    }}
                >
                    <ThemedText type="smallBold">Catatan</ThemedText>
                    <TextInput
                        value={note}
                        onChangeText={setNote}
                        placeholder="Contoh: makan siang"
                        placeholderTextColor={theme.textSecondary}
                        className="border rounded-[16px] p-3.5 mt-2.5"
                        style={{
                            color: theme.text,
                            borderColor: theme.border,
                            backgroundColor: theme.backgroundElement,
                        }}
                    />
                </View>

                <View
                    className="rounded-[20px] border p-4.5 gap-3.5 shadow-[0_10px_18px_rgba(0,0,0,0.06)]"
                    style={{
                        backgroundColor: theme.surface,
                        borderColor: theme.border,
                    }}
                >
                    <ThemedText type="smallBold">Tanggal</ThemedText>
                    <TextInput
                        value={date}
                        onChangeText={setDate}
                        placeholder="YYYY-MM-DD"
                        placeholderTextColor={theme.textSecondary}
                        className="border rounded-[16px] p-3.5 mt-2.5"
                        style={{
                            color: theme.text,
                            borderColor: theme.border,
                            backgroundColor: theme.backgroundElement,
                        }}
                    />
                    <ThemedText type="small" themeColor="textSecondary">
                        {formatDate(new Date(date).toISOString())}
                    </ThemedText>
                </View>

                <Pressable
                    className="mt-2.5 rounded-[18px] items-center justify-center py-4 shadow-[0_10px_18px_rgba(0,0,0,0.16)]"
                    style={{
                        backgroundColor: theme.accent,
                    }}
                    onPress={handleSubmit}
                >
                    <View className="flex-row items-center gap-2">
                        <Ionicons name="checkmark" size={20} color="white" />
                        <ThemedText type="smallBold" className="text-white">
                            Simpan Transaksi
                        </ThemedText>
                    </View>
                </Pressable>
            </ScrollView>
        </ThemedView>
    );
}
