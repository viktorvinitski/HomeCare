import { Stack } from "expo-router";

export default function AddDeviceLayout() {
  return (
    <Stack>
      <Stack.Screen name="index" options={{ title: "Выберите категорию" }} />
      <Stack.Screen name="plan" options={{ title: "План обслуживания" }} />
    </Stack>
  );
}