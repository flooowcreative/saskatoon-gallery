import type { CollectionConfig } from "payload";

import { adminsOnly, publicArtworkRead } from "../access";
import { slugField } from "../fields/slug";
import {
  revalidateArtworksAfterChange,
  revalidateArtworksAfterDelete,
} from "../hooks/revalidateArtworks";

export const Artworks: CollectionConfig = {
  access: {
    create: adminsOnly,
    delete: adminsOnly,
    read: publicArtworkRead,
    update: adminsOnly,
  },
  admin: {
    defaultColumns: [
      "title",
      "artistName",
      "neighborhood",
      "approvalStatus",
      "publicationStatus",
    ],
    useAsTitle: "title",
  },
  fields: [
    {
      name: "title",
      required: true,
      type: "text",
    },
    slugField(),
    {
      defaultValue: "approved",
      name: "approvalStatus",
      options: [
        {
          label: "Pending",
          value: "pending",
        },
        {
          label: "Approved",
          value: "approved",
        },
        {
          label: "Rejected",
          value: "rejected",
        },
      ],
      required: true,
      type: "select",
    },
    {
      defaultValue: "published",
      name: "publicationStatus",
      options: [
        {
          label: "Draft",
          value: "draft",
        },
        {
          label: "Published",
          value: "published",
        },
      ],
      required: true,
      type: "select",
    },
    {
      name: "primaryImage",
      relationTo: "media",
      required: true,
      type: "upload",
    },
    {
      name: "artistName",
      required: true,
      type: "text",
    },
    {
      name: "artistWebsite",
      type: "text",
    },
    {
      name: "artistSocial",
      type: "text",
    },
    {
      name: "artistBio",
      type: "textarea",
    },
    {
      name: "medium",
      required: true,
      type: "text",
    },
    {
      name: "dimensions",
      type: "text",
    },
    {
      name: "installationDate",
      type: "date",
    },
    {
      name: "locationName",
      required: true,
      type: "text",
    },
    {
      name: "neighborhood",
      required: true,
      type: "text",
    },
    {
      admin: {
        step: 0.000001,
      },
      name: "latitude",
      required: true,
      type: "number",
    },
    {
      admin: {
        step: 0.000001,
      },
      name: "longitude",
      required: true,
      type: "number",
    },
    {
      name: "description",
      required: true,
      type: "textarea",
    },
    {
      fields: [
        {
          name: "value",
          required: true,
          type: "text",
        },
      ],
      name: "tags",
      type: "array",
    },
    {
      admin: {
        description:
          "Shown on the home page and featured sections for quick curation.",
      },
      defaultValue: false,
      name: "featured",
      type: "checkbox",
    },
    {
      admin: {
        readOnly: true,
      },
      name: "submitterCredit",
      type: "text",
    },
    {
      admin: {
        readOnly: true,
      },
      name: "sourceSubmission",
      relationTo: "submissions",
      type: "relationship",
    },
  ],
  hooks: {
    afterChange: [revalidateArtworksAfterChange],
    afterDelete: [revalidateArtworksAfterDelete],
  },
  slug: "artworks",
  versions: true,
};
