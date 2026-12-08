import { postgresAdapter } from "@payloadcms/db-postgres";
import { lexicalEditor } from "@payloadcms/richtext-lexical";
import { buildConfig } from "payload";
import { en } from "payload/i18n/en";
import { ru } from "payload/i18n/ru";
import { ExercisesCollection, MediaCollection } from "./src/shared";
import { vercelBlobStorage } from "@payloadcms/storage-vercel-blob";
import sharp from "sharp";

export default buildConfig({
  editor: lexicalEditor(),
  collections: [MediaCollection, ExercisesCollection],
  secret: process.env.PAYLOAD_SECRET ?? "",
  db: postgresAdapter({
    pool: {
      connectionString: new URL(
        process.env.PAYLOAD_DB ?? "",
        process.env.DATABASE_URL,
      ).toString(),
    },
  }),
  i18n: { supportedLanguages: { ru, en } },
  cors: [process.env.NEXT_PUBLIC_URL ?? "", process.env.FRONTEND_URL ?? ""],
  csrf: [process.env.NEXT_PUBLIC_URL ?? "", process.env.FRONTEND_URL ?? ""],
  plugins: [
    vercelBlobStorage({
      enabled: true,
      addRandomSuffix: true,
      collections: {
        media: true,
      },
      token: process.env.BLOB_READ_WRITE_TOKEN,
      access: "public",
    }),
  ],
  sharp,
});
