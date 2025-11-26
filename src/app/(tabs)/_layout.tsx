import { Tabs, useRouter } from "expo-router";
import { useEffect } from "react";

export default function TabsLayout() {
  return (
    <Tabs>
      <Tabs.Screen
        name="(home)/index"
        options={{ headerShown: false, title: "home" }}
      />
    </Tabs>
  );
}
