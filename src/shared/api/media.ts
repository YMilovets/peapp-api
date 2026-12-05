import { CollectionConfig } from "payload";

export const MediaCollection: CollectionConfig = {
  slug: "media",
  labels: {
    plural: "Изображения",
    singular: "файл с обложкой упражнения",
  },
  access: {
    read: () => true,
    create: () => true,
  },
  upload: {
    staticDir: "assets",
    imageSizes: [{ name: "icon" }],
    adminThumbnail: "icon",
    mimeTypes: ["image/*"],
  },
  fields: [
    {
      name: "alt",
      type: "text",
      label: "Сопровождающий текст изображения",
      required: true,
    },
  ],
};
