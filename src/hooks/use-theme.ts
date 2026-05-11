/**
 * Learn more about light and dark modes:
 * https://docs.expo.dev/guides/color-schemes/
 */

import { Colors } from "@/constants/theme";
import { useColorScheme } from "@/hooks/use-color-scheme";
import { useThemeStore } from "@/stores/theme";

export function useTheme() {
    const scheme = useColorScheme();
    const mode = useThemeStore((state) => state.mode);
    const selectedTheme =
        mode === "system" ? (scheme === "dark" ? "dark" : "light") : mode;

    return Colors[selectedTheme];
}
