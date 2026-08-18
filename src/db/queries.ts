import { randomUUID } from "expo-crypto";
import { asc, eq, isNull } from "drizzle-orm";

import { db } from "@/db/client";
import { deviceCategories, deviceTasks, devices, maintenanceEvents } from "@/db/schema";

export async function listCategoriesWithTemplates() {
  const categories = await db.query.deviceCategories.findMany({
    orderBy: asc(deviceCategories.sortOrder),
    with: { templates: true },
  });
  return categories;
}

export type NewDeviceTaskInput = {
  templateId?: string | null;
  taskName: string;
  intervalDays: number;
};

export type NewDeviceInput = {
  categoryId: string;
  name: string;
  brand?: string | null;
  model?: string | null;
  photoUrl?: string | null;
  tasks: NewDeviceTaskInput[];
};

// Создаёт устройство вместе с задачами обслуживания; next_due_at первой задачи = created_at + interval_days
// (устройство только что добавлено, точка отсчёта — момент добавления, а не какое-то "последнее выполнение").
export async function insertDevice(input: NewDeviceInput) {
  const deviceId = randomUUID();
  const createdAt = new Date();

  await db.transaction(async (tx) => {
    await tx.insert(devices).values({
      id: deviceId,
      categoryId: input.categoryId,
      name: input.name,
      brand: input.brand ?? null,
      model: input.model ?? null,
      photoUrl: input.photoUrl ?? null,
      createdAt,
    });

    for (const task of input.tasks) {
      await tx.insert(deviceTasks).values({
        id: randomUUID(),
        deviceId,
        templateId: task.templateId ?? null,
        taskName: task.taskName,
        intervalDays: task.intervalDays,
        lastDoneAt: null,
        nextDueAt: addDays(createdAt, task.intervalDays),
        active: true,
      });
    }
  });

  return deviceId;
}

export async function archiveDevice(deviceId: string) {
  await db.update(devices).set({ archivedAt: new Date() }).where(eq(devices.id, deviceId));
}

export async function listActiveDevicesWithTasks() {
  return db.query.devices.findMany({
    where: isNull(devices.archivedAt),
    with: {
      category: true,
      tasks: { where: eq(deviceTasks.active, true) },
    },
  });
}

export async function getDeviceWithTasks(deviceId: string) {
  return db.query.devices.findFirst({
    where: eq(devices.id, deviceId),
    with: {
      category: true,
      tasks: {
        where: eq(deviceTasks.active, true),
        with: { events: { orderBy: (events, { desc }) => [desc(events.completedAt)] } },
      },
    },
  });
}

// Логика пересчёта из MVP.md, раздел 6: next_due_at = completed_at + interval_days.
// История (maintenance_events) не удаляется и не переписывается при изменении интервала.
export async function completeTask(deviceTaskId: string, completedAt: Date = new Date(), note?: string) {
  await db.transaction(async (tx) => {
    const [task] = await tx.select().from(deviceTasks).where(eq(deviceTasks.id, deviceTaskId)).limit(1);
    if (!task) throw new Error(`device_task ${deviceTaskId} not found`);

    await tx.insert(maintenanceEvents).values({
      id: randomUUID(),
      deviceTaskId,
      completedAt,
      note: note ?? null,
    });

    await tx
      .update(deviceTasks)
      .set({ lastDoneAt: completedAt, nextDueAt: addDays(completedAt, task.intervalDays) })
      .where(eq(deviceTasks.id, deviceTaskId));
  });
}

export async function updateTaskInterval(deviceTaskId: string, intervalDays: number) {
  const [task] = await db.select().from(deviceTasks).where(eq(deviceTasks.id, deviceTaskId)).limit(1);
  if (!task) throw new Error(`device_task ${deviceTaskId} not found`);

  const base = task.lastDoneAt ?? new Date();
  await db
    .update(deviceTasks)
    .set({ intervalDays, nextDueAt: addDays(base, intervalDays) })
    .where(eq(deviceTasks.id, deviceTaskId));
}

function addDays(date: Date, days: number) {
  const result = new Date(date);
  result.setDate(result.getDate() + days);
  return result;
}

export type DeviceStatus = "overdue" | "due_soon" | "ok";

// "Скоро" — из ТЗ 4.2 (🔴/🟡/🟢), точный порог не задан документом; 3 дня — рабочий дефолт для MVP.
const DUE_SOON_WINDOW_DAYS = 3;

export function getDeviceStatus(nextDueAt: Date, now: Date = new Date()): DeviceStatus {
  const diffMs = nextDueAt.getTime() - startOfDay(now).getTime();
  const diffDays = Math.floor(diffMs / (24 * 60 * 60 * 1000));
  if (diffDays < 0) return "overdue";
  if (diffDays <= DUE_SOON_WINDOW_DAYS) return "due_soon";
  return "ok";
}

function startOfDay(date: Date) {
  const result = new Date(date);
  result.setHours(0, 0, 0, 0);
  return result;
}