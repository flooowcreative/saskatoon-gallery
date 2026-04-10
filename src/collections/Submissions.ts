import type { CollectionConfig } from "payload";

import { adminsOnly } from "../access";
import { promoteApprovedSubmission } from "../hooks/promoteApprovedSubmission";

export const Submissions: CollectionConfig = {
  access: {
    create: adminsOnly,
    delete: adminsOnly,
    read: adminsOnly,
    update: adminsOnly,
  },
  admin: {
    defaultColumns: [
      "title",
      "submitterName",
      "approvalStatus",
      "locationName",
      "createdAt",
    ],
    useAsTitle: "title",
  },
  fields: [
    {
      name: "title",
      required: true,
      type: "text",
    },
    {
      name: "primaryImage",
      relationTo: "media",
      required: true,
      type: "upload",
    },
    {
      name: "artistName",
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
      name: "submitterName",
      required: true,
      type: "text",
    },
    {
      name: "submitterEmail",
      required: true,
      type: "email",
    },
    {
      name: "submitterNotes",
      type: "textarea",
    },
    {
      defaultValue: "pending",
      name: "approvalStatus",
      options: [
        {
          label: "Pending Review",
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
      admin: {
        description:
          "When a submission is approved, Payload automatically creates a public artwork record and stores it here.",
        readOnly: true,
      },
      name: "publishedArtwork",
      relationTo: "artworks",
      type: "relationship",
    },
    {
      name: "termsConfirmed",
      required: true,
      type: "checkbox",
    },
  ],
  hooks: {
    afterChange: [promoteApprovedSubmission],
  },
  slug: "submissions",
  versions: true,
};
