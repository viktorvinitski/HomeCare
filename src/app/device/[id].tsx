import { useLocalSearchParams } from "expo-router";
import { Text, View } from "react-native";

// TODO (4.4): задачи обслуживания, кнопка Done с модалкой даты, "Изменить план", история, удаление устройства.
export default function DeviceDetail() {
  const { id } = useLocalSearchParams<{ id: string }>();
  return (
    <View style={{ flex: 1, alignItems: "center", justifyContent: "center", gap: 12 }}>
      <Text style={{ fontSize: 18, fontWeight: "600" }}>Устройство {id}</Text>
    </View>
  );
}