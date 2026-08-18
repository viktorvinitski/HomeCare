import { Link } from "expo-router";
import { Text, View } from "react-native";

// TODO (4.2): список устройств, блок "Требует внимания", пустое состояние, FAB "+ Добавить устройство".
export default function Home() {
  return (
    <View style={{ flex: 1, alignItems: "center", justifyContent: "center", gap: 12 }}>
      <Text style={{ fontSize: 18, fontWeight: "600" }}>Home</Text>
      <Text>Пока нет устройств</Text>
      <Link href="/add-device">+ Добавить устройство</Link>
    </View>
  );
}