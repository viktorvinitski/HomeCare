import { Link } from "expo-router";
import { Text, View } from "react-native";

// TODO (4.3, шаг 1): выбор категории из 8 (раздел 5) + необязательное название/бренд.
export default function AddDeviceCategory() {
  return (
    <View style={{ flex: 1, alignItems: "center", justifyContent: "center", gap: 12 }}>
      <Text style={{ fontSize: 18, fontWeight: "600" }}>Выберите категорию</Text>
      <Link href="/add-device/plan">Далее</Link>
    </View>
  );
}