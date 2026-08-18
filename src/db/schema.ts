import { relations } from "drizzle-orm";
import { integer, sqliteTable, text } from "drizzle-orm/sqlite-core";

// Справочники (раздел 5 ТЗ) — статичные, наполняются один раз при первом запуске из seed-data.ts.

export const deviceCategories = sqliteTable("device_categories", {
  id: text("id").primaryKey(), // slug, напр. "washing_machine"
  name: text("name").notNull(),
  icon: text("icon").notNull(),
  sortOrder: integer("sort_order").notNull(),
});

export const maintenanceTemplates = sqliteTable("maintenance_templates", {
  id: text("id").primaryKey(), // slug, напр. "washing_machine_drum"
  categoryId: text("category_id")
    .notNull()
    .references(() => deviceCategories.id),
  taskName: text("task_name").notNull(),
  defaultIntervalDays: integer("default_interval_days").notNull(),
  icon: text("icon"),
});

// Пользовательские данные — id это UUID (expo-crypto randomUUID), без auth, раз старт анонимный (см. MVP.md, раздел 12).

export const devices = sqliteTable("devices", {
  id: text("id").primaryKey(),
  categoryId: text("category_id")
    .notNull()
    .references(() => deviceCategories.id),
  name: text("name").notNull(),
  brand: text("brand"),
  model: text("model"),
  photoUrl: text("photo_url"),
  createdAt: integer("created_at", { mode: "timestamp" }).notNull(),
  archivedAt: integer("archived_at", { mode: "timestamp" }),
});

export const deviceTasks = sqliteTable("device_tasks", {
  id: text("id").primaryKey(),
  deviceId: text("device_id")
    .notNull()
    .references(() => devices.id),
  templateId: text("template_id").references(() => maintenanceTemplates.id),
  taskName: text("task_name").notNull(),
  intervalDays: integer("interval_days").notNull(),
  lastDoneAt: integer("last_done_at", { mode: "timestamp" }),
  nextDueAt: integer("next_due_at", { mode: "timestamp" }).notNull(),
  active: integer("active", { mode: "boolean" }).notNull().default(true),
});

export const maintenanceEvents = sqliteTable("maintenance_events", {
  id: text("id").primaryKey(),
  deviceTaskId: text("device_task_id")
    .notNull()
    .references(() => deviceTasks.id),
  completedAt: integer("completed_at", { mode: "timestamp" }).notNull(),
  note: text("note"),
});

export const deviceCategoriesRelations = relations(deviceCategories, ({ many }) => ({
  templates: many(maintenanceTemplates),
  devices: many(devices),
}));

export const maintenanceTemplatesRelations = relations(maintenanceTemplates, ({ one, many }) => ({
  category: one(deviceCategories, {
    fields: [maintenanceTemplates.categoryId],
    references: [deviceCategories.id],
  }),
  tasks: many(deviceTasks),
}));

export const devicesRelations = relations(devices, ({ one, many }) => ({
  category: one(deviceCategories, {
    fields: [devices.categoryId],
    references: [deviceCategories.id],
  }),
  tasks: many(deviceTasks),
}));

export const deviceTasksRelations = relations(deviceTasks, ({ one, many }) => ({
  device: one(devices, {
    fields: [deviceTasks.deviceId],
    references: [devices.id],
  }),
  template: one(maintenanceTemplates, {
    fields: [deviceTasks.templateId],
    references: [maintenanceTemplates.id],
  }),
  events: many(maintenanceEvents),
}));

export const maintenanceEventsRelations = relations(maintenanceEvents, ({ one }) => ({
  task: one(deviceTasks, {
    fields: [maintenanceEvents.deviceTaskId],
    references: [deviceTasks.id],
  }),
}));