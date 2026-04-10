"use server";

import { getPayload } from "payload";

import config from "../payload.config";

export type SubmissionState = {
  message: string;
  status: "error" | "idle" | "success";
};

export const initialSubmissionState: SubmissionState = {
  message: "",
  status: "idle",
};

const readText = (formData: FormData, key: string) =>
  String(formData.get(key) || "").trim();

export async function submitArtwork(
  _previousState: SubmissionState,
  formData: FormData,
): Promise<SubmissionState> {
  const title = readText(formData, "title");
  const description = readText(formData, "description");
  const locationName = readText(formData, "locationName");
  const neighborhood = readText(formData, "neighborhood");
  const submitterName = readText(formData, "submitterName");
  const submitterEmail = readText(formData, "submitterEmail");
  const file = formData.get("primaryImage");
  const latitude = Number(formData.get("latitude"));
  const longitude = Number(formData.get("longitude"));
  const termsConfirmed = formData.get("termsConfirmed") === "on";

  if (!title || !description || !locationName || !neighborhood) {
    return {
      message: "Please fill in the core artwork details before submitting.",
      status: "error",
    };
  }

  if (!submitterName || !submitterEmail) {
    return {
      message: "Please include your name and email so the submission can be reviewed.",
      status: "error",
    };
  }

  if (!Number.isFinite(latitude) || !Number.isFinite(longitude)) {
    return {
      message: "Add a valid map location for the artwork.",
      status: "error",
    };
  }

  if (!(file instanceof File) || file.size === 0) {
    return {
      message: "Attach at least one clear photo so the submission can be verified.",
      status: "error",
    };
  }

  if (!termsConfirmed) {
    return {
      message: "Please confirm that you have permission to share the submitted photo.",
      status: "error",
    };
  }

  try {
    const payload = await getPayload({ config });
    const uploadData = {
      data: Buffer.from(await file.arrayBuffer()),
      mimetype: file.type || "application/octet-stream",
      name: file.name || `${title}.jpg`,
      size: file.size,
    };

    const media = await payload.create({
      collection: "media",
      data: {
        alt: `${title} community submission`,
        caption: readText(formData, "submitterNotes"),
        credit: submitterName,
      },
      file: uploadData,
    });

    await payload.create({
      collection: "submissions",
      data: {
        approvalStatus: "pending",
        artistBio: readText(formData, "artistBio"),
        artistName: readText(formData, "artistName"),
        artistSocial: readText(formData, "artistSocial"),
        artistWebsite: readText(formData, "artistWebsite"),
        description,
        dimensions: readText(formData, "dimensions"),
        installationDate: readText(formData, "installationDate") || undefined,
        latitude,
        locationName,
        longitude,
        medium: readText(formData, "medium"),
        neighborhood,
        primaryImage: media.id,
        submitterEmail,
        submitterName,
        submitterNotes: readText(formData, "submitterNotes"),
        termsConfirmed,
        title,
      },
    });

    return {
      message:
        "Thanks for contributing. Your submission is now in the moderation queue for review.",
      status: "success",
    };
  } catch (error) {
    console.error("Unable to submit artwork", error);

    return {
      message:
        "The submission could not be saved right now. Please try again once the CMS is running.",
      status: "error",
    };
  }
}
