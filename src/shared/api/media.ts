import { CollectionConfig } from "payload";

export const MediaCollection: CollectionConfig = {
  slug: "media",
  labels: {
    plural: "Изображения",
    singular: "файл с обложкой упражнения",
  },
  access: {
    read: () => true,
    create: ({ req: { user } }) => !!user,
    update: ({ req: { user } }) => !!user,
    delete: ({ req: { user } }) => !!user,
  },
  upload: {
    imageSizes: [
      {
        name: "icon",
        width: 600,
        position: "centre",
      },
    ],
    adminThumbnail: "icon",
    mimeTypes: ["image/*"],
  },
  fields: [
    {
      name: "alt",
      type: "text",
      label: "Сопровождающий текст изображения",
      defaultValue: "Изображение"
    },
  ],
};
