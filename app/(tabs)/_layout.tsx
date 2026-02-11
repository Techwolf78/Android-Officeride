import { Colors } from "@/constants/theme";
import { useColorScheme } from "@/hooks/use-color-scheme";
import MaterialIcons from "@expo/vector-icons/MaterialIcons";
import { Tabs } from "expo-router";
import React from "react";

export default function TabLayout() {
  const colorScheme = useColorScheme() ?? "light";

  const tint = Colors[colorScheme].tint;
  const background = colorScheme === "dark" ? "#0b0b0b" : "#ffffff";

  return (
    <Tabs
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor: tint,
        tabBarInactiveTintColor: colorScheme === "dark" ? "#9aa0a6" : "#6b7280",
        tabBarShowLabel: true,
        tabBarLabelStyle: { fontSize: 12, fontWeight: "600", marginBottom: 4 },
        tabBarStyle: {
          position: "absolute",
          left: 16,
          right: 16,
          bottom: 16,
          height: 72,
          borderRadius: 999,
          paddingHorizontal: 16,
          paddingTop: 8,
          backgroundColor: background,
          shadowColor: "#000",
          shadowOffset: { width: 0, height: 6 },
          shadowOpacity: 0.12,
          shadowRadius: 12,
          elevation: 8,
        },
        tabBarIcon: ({ focused, color, size }) => {
          const name = route.name === "index" ? "home" : "directions-car";
          const iconSize = focused ? 30 : 24;
          return <MaterialIcons name={name} size={iconSize} color={color} />;
        },
      })}
    >
      <Tabs.Screen name="index" options={{ title: "Home" }} />
      <Tabs.Screen name="my-rides" options={{ title: "My Rides" }} />
    </Tabs>
  );
}
