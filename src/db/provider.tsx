import { useMigrations } from "drizzle-orm/expo-sqlite/migrator";
import { useEffect, useState, type PropsWithChildren } from "react";
import { Text, View } from "react-native";

import migrations from "../../drizzle/migrations";
import { db } from "@/db/client";
import { seedIfEmpty } from "@/db/seed";

export function DatabaseProvider({ children }: PropsWithChildren) {
  const { success: migrationsSuccess, error: migrationsError } = useMigrations(db, migrations);
  const [seedError, setSeedError] = useState<Error | null>(null);
  const [seedDone, setSeedDone] = useState(false);

  useEffect(() => {
    if (!migrationsSuccess) return;
    seedIfEmpty(db)
      .then(() => setSeedDone(true))
      .catch((e) => setSeedError(e instanceof Error ? e : new Error(String(e))));
  }, [migrationsSuccess]);

  const error = migrationsError ?? seedError;
  if (error) {
    return (
      <View style={{ flex: 1, alignItems: "center", justifyContent: "center", padding: 24 }}>
        <Text style={{ fontWeight: "600", marginBottom: 8 }}>Ошибка базы данных</Text>
        <Text>{error.message}</Text>
      </View>
    );
  }

  if (!migrationsSuccess || !seedDone) {
    return (
      <View style={{ flex: 1, alignItems: "center", justifyContent: "center" }}>
        <Text>Загрузка…</Text>
      </View>
    );
  }

  return <>{children}</>;
}