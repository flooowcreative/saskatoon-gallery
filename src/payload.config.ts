import path from "node:path";
import { fileURLToPath } from "node:url";

import { sqliteAdapter } from "@payloadcms/db-sqlite";
import { lexicalEditor } from "@payloadcms/richtext-lexical";
import { buildConfig } from "payload";
import sharp from "sharp";

import { Admins } from "./collections/Admins";
import { Artworks } from "./collections/Artworks";
import { Media } from "./collections/Media";
import { Submissions } from "./collections/Submissions";

const filename = fileURLToPath(import.meta.url);
const dirname = path.dirname(filename);

export default buildConfig({
  admin: {
    importMap: {
      baseDir: path.resolve(dirname, "app/(payload)"),
      importMapFile: path.resolve(dirname, "app/(payload)/admin/importMap.ts"),
    },
    meta: {
      titleSuffix: " | Saskatoon Street Art",
    },
    user: "admins",
  },
  collections: [Admins, Media, Artworks, Submissions],
  cors: [process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"],
  db: sqliteAdapter({
    client: {
      url: process.env.DATABASE_URI || "file:./street-art.db",
    },
    push: true,
  }),
  editor: lexicalEditor({}),
  graphQL: {
    disablePlaygroundInProduction: false,
  },
  secret: process.env.PAYLOAD_SECRET || "dev-secret-change-me",
  serverURL: process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000",
  sharp,
  typescript: {
    outputFile: path.resolve(dirname, "payload-types.ts"),
  },
});
