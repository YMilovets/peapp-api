import { CollectionConfig } from "payload";

export const ExercisesCollection: CollectionConfig = {
  slug: "exercises",
  labels: {
    plural: "Упражнения",
    singular: "комплекс упражнений",
  },
  access: {
    read: () => true,
    create: ({ req: { user } }) => {
      return !!user;
    },
  },
  fields: [
    {
      name: "title",
      type: "text",
      label: "Название упражнения",
      required: true,
    },
    {
      name: "link",
      type: "text",
      label: "Идентификатор ключа ссылки упражнения",
      required: true,
    },
    {
      name: "action",
      type: "textarea",
      label: "Описание упражнения",
      required: true,
    },
    {
      name: "count_repeat",
      type: "number",
      label: "Количество повторений упражнения",
      min: 1,
      defaultValue: 1,
    },
    {
      name: "time_progress",
      type: "number",
      label: "Продолжительность выполнения упражнения от 1 секунды",
      min: 1,
      defaultValue: 1,
    },
    {
      name: "time_pause",
      type: "number",
      label: "Время перерыва упражнения (от 1 до 10 секунд)",
      min: 1,
      max: 10,
      defaultValue: 5,
    },
    {
      name: "delta_time",
      type: "number",
      label:
        "Коэффициент арифметической прогрессии перерыва упражнения (от 0 до 10)",
      min: 0,
      max: 10,
      defaultValue: 0,
    },
    {
      name: "delay_exercise",
      type: "number",
      label: "Время перерыва до начала упражнения от 0 до 10 секунд",
      min: 0,
      max: 10,
      defaultValue: 0,
    },
    {
      name: "img",
      type: "upload",
      relationTo: "media",
      label: "Путь до картинки упражнения",
    },
  ],
};
