import { Platform, StyleSheet, Text, type TextProps } from "react-native";

import { Fonts, ThemeColor } from "@/constants/theme";
import { useTheme } from "@/hooks/use-theme";

export type ThemedTextProps = TextProps & {
    type?:
        | "default"
        | "title"
        | "small"
        | "smallBold"
        | "subtitle"
        | "link"
        | "linkPrimary"
        | "code";
    themeColor?: ThemeColor;
};

export function ThemedText({
    style,
    type = "default",
    themeColor,
    ...rest
}: ThemedTextProps) {
    const theme = useTheme();
    const baseStyle = [{ color: theme[themeColor ?? "text"] }];

    if (type === "default") baseStyle.push(styles.default);
    if (type === "title") baseStyle.push(styles.title);
    if (type === "small") baseStyle.push(styles.small);
    if (type === "smallBold") baseStyle.push(styles.smallBold);
    if (type === "subtitle") baseStyle.push(styles.subtitle);
    if (type === "link") baseStyle.push(styles.link);
    if (type === "linkPrimary")
        baseStyle.push(styles.linkPrimary, { color: theme.accent });
    if (type === "code") baseStyle.push(styles.code);

    return <Text style={[...baseStyle, style]} {...rest} />;
}

const styles = StyleSheet.create({
    small: {
        fontSize: 14,
        lineHeight: 20,
        fontWeight: 500,
    },
    smallBold: {
        fontSize: 14,
        lineHeight: 20,
        fontWeight: 700,
    },
    default: {
        fontSize: 16,
        lineHeight: 24,
        fontWeight: 500,
    },
    title: {
        fontSize: 48,
        fontWeight: 600,
        lineHeight: 52,
    },
    subtitle: {
        fontSize: 32,
        lineHeight: 44,
        fontWeight: 600,
    },
    link: {
        lineHeight: 30,
        fontSize: 14,
    },
    linkPrimary: {
        lineHeight: 30,
        fontSize: 14,
        color: "#3c87f7",
    },
    code: {
        fontFamily: Fonts.mono,
        fontWeight: Platform.select({ android: 700 }) ?? 500,
        fontSize: 12,
    },
});
