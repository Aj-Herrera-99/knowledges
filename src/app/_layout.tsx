import { ThemeProvider } from "@react-navigation/native";
import { Stack } from "expo-router";
// import { StatusBar } from "react-native";
import { NAV_THEME } from "../lib/theme";
import { PortalHost } from "@rn-primitives/portal";
import "../../global.css";

export default function RootLayout() {
  return (
    <ThemeProvider value={NAV_THEME["dark"]}>
      {/* <StatusBar /> */}
      <Stack>
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen name="sign-in" options={{ headerShown: false }} />
        <Stack.Screen name="sign-up" options={{ headerShown: false }} />
      </Stack>
      <PortalHost />
    </ThemeProvider>
  );
}
