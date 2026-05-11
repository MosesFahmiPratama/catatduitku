import {
    DarkTheme,
    DefaultTheme,
    ThemeProvider,
} from "@react-navigation/native";
import { Stack } from "expo-router";
import { useEffect } from "react";
import { useColorScheme } from "react-native";

import { initializeDatabase } from "@/services/db";
import { useThemeStore } from "@/stores/theme";

function AppInitializer() {
    const loadMode = useThemeStore((state) => state.loadMode);

    useEffect(() => {
        initializeDatabase();
        loadMode();
    }, [loadMode]);

    return null;
}

export default function RootLayout() {
    const colorScheme = useColorScheme();
    const mode = useThemeStore((state) => state.mode);
    const themeName =
        mode === "system" ? (colorScheme === "dark" ? "dark" : "light") : mode;

    return (
        <ThemeProvider value={themeName === "dark" ? DarkTheme : DefaultTheme}>
            <AppInitializer />
            <Stack screenOptions={{ headerShown: false }} />
        </ThemeProvider>
    );
}
