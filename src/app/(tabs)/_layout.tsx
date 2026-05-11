import FontAwesome from "@expo/vector-icons/FontAwesome";
import MaterialCommunityIcons from "@expo/vector-icons/MaterialCommunityIcons";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import React from "react";
import { useColorScheme } from "react-native";

import { Colors } from "@/constants/theme";
import DashboardScreen from "./index";
import SettingsScreen from "./settings";
import StatisticsScreen from "./statistics";

const Tab = createBottomTabNavigator();

export default function TabsLayout() {
    const scheme = useColorScheme();
    const colors = Colors[scheme === "unspecified" ? "light" : scheme];

    return (
        <Tab.Navigator
            screenOptions={{
                tabBarActiveTintColor: colors.text,
                tabBarInactiveTintColor: colors.textSecondary,
                tabBarStyle: {
                    backgroundColor: colors.background,
                    borderTopColor: colors.backgroundElement,
                },
                headerShown: false,
            }}
        >
            <Tab.Screen
                name="index"
                component={DashboardScreen}
                options={{
                    title: "Dashboard",
                    tabBarIcon: ({ color }) => (
                        <FontAwesome name="home" size={24} color={color} />
                    ),
                }}
            />
            <Tab.Screen
                name="statistics"
                component={StatisticsScreen}
                options={{
                    title: "Statistics",
                    tabBarIcon: ({ color }) => (
                        <MaterialCommunityIcons
                            name="chart-box"
                            size={24}
                            color={color}
                        />
                    ),
                }}
            />
            <Tab.Screen
                name="settings"
                component={SettingsScreen}
                options={{
                    title: "Pengaturan",
                    tabBarIcon: ({ color }) => (
                        <MaterialCommunityIcons
                            name="cog"
                            size={24}
                            color={color}
                        />
                    ),
                }}
            />
        </Tab.Navigator>
    );
}
