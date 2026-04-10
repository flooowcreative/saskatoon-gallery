import type { CollectionAfterChangeHook } from "payload";

import { formatSlug } from "../lib/slug";

export const promoteApprovedSubmission: CollectionAfterChangeHook = async ({
  doc,
  previousDoc,
  req,
}) => {
  if (req.context?.skipSubmissionPromotion) {
    return doc;
  }

  if (doc.approvalStatus !== "approved") {
    return doc;
  }

  if (doc.publishedArtwork) {
    return doc;
  }

  if (previousDoc?.approvalStatus === "approved") {
    return doc;
  }

  const artwork = await req.payload.create({
    collection: "artworks",
    data: {
      approvalStatus: "approved",
      artistBio: doc.artistBio,
      artistName: doc.artistName || "Unknown artist",
      artistSocial: doc.artistSocial,
      artistWebsite: doc.artistWebsite,
      description: doc.description,
      dimensions: doc.dimensions,
      installationDate: doc.installationDate,
      latitude: doc.latitude,
      locationName: doc.locationName,
      longitude: doc.longitude,
      medium: doc.medium || "Public art",
      neighborhood: doc.neighborhood,
      primaryImage: doc.primaryImage,
      publicationStatus: "published",
      sourceSubmission: doc.id,
      submitterCredit: doc.submitterName,
      tags:
        doc.tags?.map((tag: { value?: string }) => ({
          value: tag.value,
        })) ?? [],
      title: doc.title,
      slug: formatSlug(doc.title),
    },
  });

  await req.payload.update({
    collection: "submissions",
    context: {
      skipSubmissionPromotion: true,
    },
    data: {
      publishedArtwork: artwork.id,
    },
    id: doc.id,
  });

  return doc;
};
