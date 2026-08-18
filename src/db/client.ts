import { drizzle } from "drizzle-orm/expo-sqlite";
import { openDatabaseSync } from "expo-sqlite";

import * as schema from "@/db/schema";

export const expoDb = openDatabaseSync("home-care.db", { enableChangeListener: true });

export const db = drizzle(expoDb, { schema });