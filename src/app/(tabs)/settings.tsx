import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router";
import { Pressable, ScrollView, View } from "react-native";

import { ThemedText } from "@/components/themed-text";
import { ThemedView } from "@/components/themed-view";
import { useTheme } from "@/hooks/use-theme";
import { useThemeStore } from "@/stores/theme";

const options = [
    { key: "system", label: "Gunakan tema sistem" },
    { key: "light", label: "Tema terang" },
    { key: "dark", label: "Tema gelap" },
] as const;

export default function SettingsScreen() {
    const router = useRouter();
    const theme = useTheme();
    const mode = useThemeStore(
        (state: import("@/stores/theme").ThemeState) => state.mode,
    );
    const setMode = useThemeStore(
        (state: import("@/stores/theme").ThemeState) => state.setMode,
    );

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
                    <ThemedText type="subtitle">Pengaturan</ThemedText>
                    <Pressable className="p-2" onPress={() => router.back()}>
                        <ThemedText type="linkPrimary">Tutup</ThemedText>
                    </Pressable>
                </View>

                <View
                    className="rounded-[20px] border p-4.5 gap-4 shadow-[0_10px_18px_rgba(0,0,0,0.06)]"
                    style={{
                        backgroundColor: theme.surface,
                        borderColor: theme.border,
                    }}
                >
                    <ThemedText type="smallBold">Tema Aplikasi</ThemedText>
                    {options.map((option) => (
                        <Pressable
                            key={option.key}
                            onPress={() => setMode(option.key)}
                            className="rounded-[16px] py-4 px-4.5"
                            style={{
                                backgroundColor:
                                    mode === option.key
                                        ? theme.backgroundElement
                                        : theme.background,
                                borderColor:
                                    mode === option.key
                                        ? theme.accent
                                        : "transparent",
                                borderWidth: 1,
                            }}
                        >
                            <ThemedText
                                type={
                                    mode === option.key
                                        ? "smallBold"
                                        : "default"
                                }
                            >
                                {option.label}
                            </ThemedText>
                        </Pressable>
                    ))}
                </View>

                <View
                    className="rounded-[20px] border p-4.5 gap-4 shadow-[0_10px_18px_rgba(0,0,0,0.06)]"
                    style={{
                        backgroundColor: theme.surface,
                        borderColor: theme.border,
                    }}
                >
                    <ThemedText type="smallBold">Privasi & Offline</ThemedText>
                    <ThemedText type="small">
                        Semua data disimpan secara lokal di perangkat Anda.
                        Tidak perlu login atau sinkronisasi cloud.
                    </ThemedText>
                </View>
            </ScrollView>
        </ThemedView>
    );
}
