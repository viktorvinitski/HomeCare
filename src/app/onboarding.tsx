import { Link } from "expo-router";
import { Text, View } from "react-native";

// TODO: 3 шага из ТЗ (4.1) — ценность, запрос push-разрешения, добавление первого устройства.
export default function Onboarding() {
  return (
    <View style={{ flex: 1, alignItems: "center", justifyContent: "center", gap: 12 }}>
      <Text style={{ fontSize: 20, fontWeight: "600" }}>
        You don't have to remember what needs maintenance. We do.
      </Text>
      <Link href="/(tabs)">Продолжить</Link>
    </View>
  );
}