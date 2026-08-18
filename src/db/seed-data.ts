// Статичные справочники из MVP.md, раздел 5. Правятся здесь и переносятся в БД миграцией seed при первом запуске.

export type SeedCategory = {
  id: string;
  name: string;
  icon: string;
  sortOrder: number;
  templates: { id: string; taskName: string; defaultIntervalDays: number }[];
};

export const SEED_CATEGORIES: SeedCategory[] = [
  {
    id: "washing_machine",
    name: "Стиральная машина",
    icon: "🧺",
    sortOrder: 1,
    templates: [
      { id: "washing_machine__drum", taskName: "Чистка барабана", defaultIntervalDays: 30 },
      { id: "washing_machine__drain_filter", taskName: "Фильтр слива", defaultIntervalDays: 90 },
      { id: "washing_machine__hoses", taskName: "Проверка шлангов", defaultIntervalDays: 365 },
    ],
  },
  {
    id: "dishwasher",
    name: "Посудомоечная машина",
    icon: "🍽️",
    sortOrder: 2,
    templates: [
      { id: "dishwasher__filter", taskName: "Чистка фильтра", defaultIntervalDays: 30 },
      { id: "dishwasher__nozzles", taskName: "Чистка форсунок", defaultIntervalDays: 90 },
      { id: "dishwasher__cleaner", taskName: "Очиститель машины", defaultIntervalDays: 90 },
    ],
  },
  {
    id: "coffee_machine",
    name: "Кофемашина",
    icon: "☕",
    sortOrder: 3,
    templates: [
      { id: "coffee_machine__descaling", taskName: "Декальцинация", defaultIntervalDays: 60 },
      {
        id: "coffee_machine__water_filter",
        taskName: "Замена водного фильтра",
        defaultIntervalDays: 60,
      },
      {
        id: "coffee_machine__brew_unit",
        taskName: "Чистка блока заваривания",
        defaultIntervalDays: 14,
      },
      { id: "coffee_machine__milk_system", taskName: "Чистка молочной системы", defaultIntervalDays: 7 },
    ],
  },
  {
    id: "vacuum",
    name: "Пылесос",
    icon: "🧹",
    sortOrder: 4,
    templates: [
      { id: "vacuum__filter", taskName: "Чистка/замена фильтра", defaultIntervalDays: 30 },
      { id: "vacuum__brush", taskName: "Проверка щётки", defaultIntervalDays: 30 },
    ],
  },
  {
    id: "robot_vacuum",
    name: "Робот-пылесос",
    icon: "🤖",
    sortOrder: 5,
    templates: [
      { id: "robot_vacuum__main_brush", taskName: "Основная щётка", defaultIntervalDays: 14 },
      { id: "robot_vacuum__side_brushes", taskName: "Боковые щётки", defaultIntervalDays: 14 },
      { id: "robot_vacuum__filter", taskName: "Фильтр", defaultIntervalDays: 30 },
      { id: "robot_vacuum__sensors", taskName: "Сенсоры", defaultIntervalDays: 30 },
      { id: "robot_vacuum__mop", taskName: "Швабра", defaultIntervalDays: 7 },
    ],
  },
  {
    id: "air_conditioner",
    name: "Кондиционер",
    icon: "❄️",
    sortOrder: 6,
    templates: [
      { id: "air_conditioner__filter", taskName: "Чистка фильтра", defaultIntervalDays: 30 },
      {
        id: "air_conditioner__season_service",
        taskName: "Сервис перед сезоном",
        defaultIntervalDays: 180,
      },
    ],
  },
  {
    id: "air_purifier",
    name: "Очиститель воздуха",
    icon: "🌬️",
    sortOrder: 7,
    templates: [
      { id: "air_purifier__filter", taskName: "Замена фильтра", defaultIntervalDays: 90 },
    ],
  },
  {
    id: "refrigerator",
    name: "Холодильник",
    icon: "🧊",
    sortOrder: 8,
    templates: [
      {
        id: "refrigerator__condenser",
        taskName: "Чистка конденсатора",
        defaultIntervalDays: 180,
      },
      {
        id: "refrigerator__water_filter",
        taskName: "Замена фильтра воды (если есть)",
        defaultIntervalDays: 180,
      },
    ],
  },
];