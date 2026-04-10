import type { CollectionConfig } from "payload";

import { adminsOnly } from "../access";

export const Admins: CollectionConfig = {
  access: {
    create: adminsOnly,
    delete: adminsOnly,
    read: adminsOnly,
    update: adminsOnly,
  },
  admin: {
    defaultColumns: ["name", "email", "role"],
    useAsTitle: "name",
  },
  auth: true,
  fields: [
    {
      name: "name",
      required: true,
      type: "text",
    },
    {
      defaultValue: "editor",
      name: "role",
      options: [
        {
          label: "Super Admin",
          value: "super-admin",
        },
        {
          label: "Editor",
          value: "editor",
        },
        {
          label: "Moderator",
          value: "moderator",
        },
      ],
      required: true,
      type: "select",
    },
  ],
  slug: "admins",
};
