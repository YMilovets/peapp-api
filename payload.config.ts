import { postgresAdapter } from "@payloadcms/db-postgres";
import { lexicalEditor } from "@payloadcms/richtext-lexical";
import { buildConfig } from "payload";
import { en } from "payload/i18n/en";
import { ru } from "payload/i18n/ru";
import { ExercisesCollection, MediaCollection } from "./src/shared";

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
  cors: [process.env.FRONTEND_URL ?? ""]
});
