/**
 * Below are the colors that are used in the app. The colors are defined in the light and dark mode.
 * There are many other ways to style your app. For example, [Nativewind](https://www.nativewind.dev/), [Tamagui](https://tamagui.dev/), [unistyles](https://reactnativeunistyles.vercel.app), etc.
 */

import "@/global.css";

import { Platform } from "react-native";

export const Colors = {
    light: {
        text: "#0F172A",
        background: "#EFF5FF",
        backgroundElement: "rgba(255, 255, 255, 0.72)",
        backgroundSelected: "rgba(255, 255, 255, 0.9)",
        surface: "rgba(255, 255, 255, 0.82)",
        border: "rgba(148, 163, 184, 0.24)",
        accent: "#5B7BFF",
        accentSecondary: "#A584FF",
        textSecondary: "#64748B",
        gradientFrom: "#E8EEFF",
        gradientTo: "#FFFFFF",
    },
    dark: {
        text: "#F8FAFC",
        background: "#0B1326",
        backgroundElement: "rgba(26, 33, 61, 0.78)",
        backgroundSelected: "rgba(38, 49, 84, 0.88)",
        surface: "rgba(19, 28, 52, 0.78)",
        border: "rgba(148, 163, 184, 0.18)",
        accent: "#7C92FF",
        accentSecondary: "#A78BFF",
        textSecondary: "#A5B4FC",
        gradientFrom: "#091224",
        gradientTo: "#151F3A",
    },
} as const;

export type ThemeColor = keyof typeof Colors.light & keyof typeof Colors.dark;

export const Fonts = Platform.select({
    ios: {
        /** iOS `UIFontDescriptorSystemDesignDefault` */
        sans: "system-ui",
        /** iOS `UIFontDescriptorSystemDesignSerif` */
        serif: "ui-serif",
        /** iOS `UIFontDescriptorSystemDesignRounded` */
        rounded: "ui-rounded",
        /** iOS `UIFontDescriptorSystemDesignMonospaced` */
        mono: "ui-monospace",
    },
    default: {
        sans: "normal",
        serif: "serif",
        rounded: "normal",
        mono: "monospace",
    },
    web: {
        sans: "var(--font-display)",
        serif: "var(--font-serif)",
        rounded: "var(--font-rounded)",
        mono: "var(--font-mono)",
    },
});

export const Spacing = {
    half: 2,
    one: 4,
    two: 8,
    three: 16,
    four: 24,
    five: 32,
    six: 64,
} as const;

export const BottomTabInset = Platform.select({ ios: 50, android: 80 }) ?? 0;
export const MaxContentWidth = 800;
