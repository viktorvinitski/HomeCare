import { Text, View } from "react-native";

// TODO (4.5): лента выполненных задач + настройки (уведомления, тихие часы, язык, удаление аккаунта).
export default function HistoryAndSettings() {
  return (
    <View style={{ flex: 1, alignItems: "center", justifyContent: "center", gap: 12 }}>
      <Text style={{ fontSize: 18, fontWeight: "600" }}>История и настройки</Text>
    </View>
  );
}