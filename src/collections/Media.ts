import path from "node:path";

import type { CollectionConfig } from "payload";

import { adminsOnly } from "../access";

export const Media: CollectionConfig = {
  access: {
    create: adminsOnly,
    delete: adminsOnly,
    read: () => true,
    update: adminsOnly,
  },
  admin: {
    defaultColumns: ["filename", "alt", "credit"],
    useAsTitle: "alt",
  },
  fields: [
    {
      name: "alt",
      required: true,
      type: "text",
    },
    {
      name: "credit",
      type: "text",
    },
    {
      name: "caption",
      type: "textarea",
    },
  ],
  slug: "media",
  upload: {
    adminThumbnail: "card",
    focalPoint: true,
    imageSizes: [
      {
        fit: "cover",
        height: 360,
        name: "thumbnail",
        width: 480,
      },
      {
        fit: "cover",
        height: 720,
        name: "card",
        width: 960,
      },
      {
        fit: "inside",
        height: 1600,
        name: "detail",
        width: 2000,
      },
      {
        fit: "cover",
        height: 630,
        name: "social",
        width: 1200,
      },
    ],
    mimeTypes: ["image/*"],
    staticDir: path.resolve(process.cwd(), "media"),
  },
};
