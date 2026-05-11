import AsyncStorage from "@react-native-async-storage/async-storage";
import { create } from "zustand";

export type ThemeMode = "system" | "light" | "dark";

export interface ThemeState {
    mode: ThemeMode;
    loaded: boolean;
    setMode: (mode: ThemeMode) => Promise<void>;
    loadMode: () => Promise<void>;
}

const STORAGE_KEY = "catatduitku.themeMode";

export const useThemeStore = create<ThemeState>((set) => ({
    mode: "system",
    loaded: false,
    setMode: async (mode) => {
        try {
            await AsyncStorage.setItem(STORAGE_KEY, mode);
            set({ mode });
        } catch {
            set({ mode });
        }
    },
    loadMode: async () => {
        try {
            const stored = await AsyncStorage.getItem(STORAGE_KEY);
            set({
                mode:
                    stored === "light" || stored === "dark" ? stored : "system",
                loaded: true,
            });
        } catch {
            set({ loaded: true });
        }
    },
}));
