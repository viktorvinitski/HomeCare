import { QueryClientProvider } from "@tanstack/react-query";
import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";

import { DatabaseProvider } from "@/db/provider";
import { queryClient } from "@/lib/query-client";

export default function RootLayout() {
  return (
    <DatabaseProvider>
      <QueryClientProvider client={queryClient}>
        <StatusBar style="auto" />
        <Stack screenOptions={{ headerShown: false }}>
          <Stack.Screen name="onboarding" />
          <Stack.Screen name="(tabs)" />
          <Stack.Screen name="device/[id]" options={{ headerShown: true }} />
          <Stack.Screen
            name="add-device"
            options={{ presentation: "modal", headerShown: true }}
          />
        </Stack>
      </QueryClientProvider>
    </DatabaseProvider>
  );
}