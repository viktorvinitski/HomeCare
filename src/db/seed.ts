import type { ExpoSQLiteDatabase } from "drizzle-orm/expo-sqlite";

import * as schema from "@/db/schema";
import { SEED_CATEGORIES } from "@/db/seed-data";

// Идемпотентно: наполняет справочники только если они ещё пустые (первый запуск).
export async function seedIfEmpty(db: ExpoSQLiteDatabase<typeof schema>) {
  const existing = await db.select({ id: schema.deviceCategories.id }).from(schema.deviceCategories).limit(1);
  if (existing.length > 0) return;

  await db.transaction(async (tx) => {
    for (const category of SEED_CATEGORIES) {
      await tx.insert(schema.deviceCategories).values({
        id: category.id,
        name: category.name,
        icon: category.icon,
        sortOrder: category.sortOrder,
      });

      for (const template of category.templates) {
        await tx.insert(schema.maintenanceTemplates).values({
          id: template.id,
          categoryId: category.id,
          taskName: template.taskName,
          defaultIntervalDays: template.defaultIntervalDays,
        });
      }
    }
  });
}