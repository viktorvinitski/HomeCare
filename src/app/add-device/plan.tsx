import { Text, View } from "react-native";

// TODO (4.3, шаг 2): предложенный план обслуживания — снять галочку/изменить интервал/подтвердить.
export default function AddDevicePlan() {
  return (
    <View style={{ flex: 1, alignItems: "center", justifyContent: "center", gap: 12 }}>
      <Text style={{ fontSize: 18, fontWeight: "600" }}>Предложенный план обслуживания</Text>
    </View>
  );
}