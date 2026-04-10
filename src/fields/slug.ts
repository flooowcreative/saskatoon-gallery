import type { Field } from "payload";

import { formatSlug } from "../lib/slug";

export const slugField = (sourceField = "title"): Field => ({
  admin: {
    description: "Auto-generated from the title, but still editable.",
    position: "sidebar",
  },
  hooks: {
    beforeValidate: [
      ({ data, value }) => {
        const fallback = data?.[sourceField];

        if (typeof value === "string" && value.trim().length > 0) {
          return formatSlug(value);
        }

        if (typeof fallback === "string" && fallback.trim().length > 0) {
          return formatSlug(fallback);
        }

        return value;
      },
    ],
  },
  index: true,
  name: "slug",
  required: true,
  type: "text",
  unique: true,
});
