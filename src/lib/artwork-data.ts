import { unstable_cache } from "next/cache";
import { getPayload } from "payload";

import config from "../payload.config";

export type DisplayArtwork = {
  artistBio: string;
  artistName: string;
  artistSocial?: string;
  artistWebsite?: string;
  description: string;
  dimensions: string;
  image: {
    alt: string;
    height: number;
    src: string;
    width: number;
  };
  installationDate: string;
  latitude: number;
  locationName: string;
  longitude: number;
  medium: string;
  neighborhood: string;
  slug: string;
  source: "cms" | "demo";
  submitterCredit?: string;
  tags: string[];
  title: string;
};

export const demoArtworks: DisplayArtwork[] = [
  {
    artistBio:
      "Mara Leon is a prairie muralist whose work blends abstract flora, local folklore, and large-scale movement.",
    artistName: "Mara Leon",
    artistSocial: "https://www.instagram.com/",
    artistWebsite: "https://example.com/mara-leon",
    description:
      "A sweeping river-and-sky composition designed to mirror the South Saskatchewan shoreline and the shifting colours of the prairie evening.",
    dimensions: "Approx. 22m x 8m",
    image: {
      alt: "Illustrated placeholder for River Valley Echoes mural.",
      height: 1080,
      src: "/art/river-valley-echoes.svg",
      width: 1600,
    },
    installationDate: "2023-08-14",
    latitude: 52.1265,
    locationName: "River Landing Promenade",
    longitude: -106.6646,
    medium: "Acrylic mural on concrete",
    neighborhood: "Downtown",
    slug: "river-valley-echoes",
    source: "demo",
    submitterCredit: "Seed demo record",
    tags: ["river", "colour", "landmark"],
    title: "River Valley Echoes",
  },
  {
    artistBio:
      "K. Sunday works across mural painting and public installations, often focusing on transit corridors and pedestrian spaces.",
    artistName: "K. Sunday",
    artistSocial: "https://www.instagram.com/",
    description:
      "A layered field of geometric grasses and neon trail lines intended to make the underpass feel bright, safe, and cinematic after dusk.",
    dimensions: "Approx. 18m x 6m",
    image: {
      alt: "Illustrated placeholder for Prairie Motion mural.",
      height: 1080,
      src: "/art/prairie-motion.svg",
      width: 1600,
    },
    installationDate: "2022-06-03",
    latitude: 52.1181,
    locationName: "Broadway underpass wall",
    longitude: -106.6528,
    medium: "Spray paint and protective sealant",
    neighborhood: "Nutana",
    slug: "prairie-motion",
    source: "demo",
    submitterCredit: "Seed demo record",
    tags: ["underpass", "transit", "night lighting"],
    title: "Prairie Motion",
  },
  {
    artistBio:
      "Studio Orbit is a collaborative duo known for painting facades that emphasize shared memory, constellation patterns, and layered typography.",
    artistName: "Studio Orbit",
    artistSocial: "https://www.instagram.com/",
    artistWebsite: "https://example.com/studio-orbit",
    description:
      "A bold alley mural anchored by warm suns, letter fragments, and floating marker shapes that change tone dramatically across the day.",
    dimensions: "Approx. 14m x 10m",
    image: {
      alt: "Illustrated placeholder for Alley Constellation mural.",
      height: 1080,
      src: "/art/alley-constellation.svg",
      width: 1600,
    },
    installationDate: "2024-05-27",
    latitude: 52.1309,
    locationName: "Back lane near 20th Street West",
    longitude: -106.6815,
    medium: "Aerosol, acrylic, and wheatpaste accents",
    neighborhood: "Riversdale",
    slug: "alley-constellation",
    source: "demo",
    submitterCredit: "Seed demo record",
    tags: ["alley", "typography", "community wall"],
    title: "Alley Constellation",
  },
  {
    artistBio:
      "Naya Friesen focuses on public portraiture and storytelling works that give neighbourhood walls a strong emotional centre.",
    artistName: "Naya Friesen",
    artistSocial: "https://www.instagram.com/",
    description:
      "A portrait-led wall celebrating collective voice, painted with layered halos and hand-drawn symbols that read clearly from both the sidewalk and passing traffic.",
    dimensions: "Approx. 16m x 9m",
    image: {
      alt: "Illustrated placeholder for Underpass Chorus mural.",
      height: 1080,
      src: "/art/underpass-chorus.svg",
      width: 1600,
    },
    installationDate: "2021-09-11",
    latitude: 52.1468,
    locationName: "City Park retaining wall",
    longitude: -106.6618,
    medium: "Latex mural with anti-graffiti topcoat",
    neighborhood: "City Park",
    slug: "underpass-chorus",
    source: "demo",
    submitterCredit: "Seed demo record",
    tags: ["portrait", "community", "voice"],
    title: "Underpass Chorus",
  },
];

const coerceText = (value: unknown) =>
  typeof value === "string" ? value : typeof value === "number" ? String(value) : "";

const coerceNumber = (value: unknown) =>
  typeof value === "number" ? value : Number(value ?? 0);

const getImageFromDoc = (value: Record<string, unknown> | undefined, title: string) => {
  const sizes =
    value && typeof value.sizes === "object" && value.sizes !== null
      ? (value.sizes as Record<string, Record<string, unknown>>)
      : null;

  const detail = sizes?.detail;
  const card = sizes?.card;

  return {
    alt: coerceText(value?.alt) || `${title} artwork image`,
    height: coerceNumber(detail?.height) || coerceNumber(card?.height) || 1080,
    src:
      coerceText(detail?.url) ||
      coerceText(card?.url) ||
      coerceText(value?.url) ||
      "/art/river-valley-echoes.svg",
    width: coerceNumber(detail?.width) || coerceNumber(card?.width) || 1600,
  };
};

const mapArtworkDoc = (doc: Record<string, unknown>): DisplayArtwork | null => {
  const slug = coerceText(doc.slug);
  const title = coerceText(doc.title);

  if (!slug || !title) {
    return null;
  }

  const primaryImage =
    doc.primaryImage && typeof doc.primaryImage === "object"
      ? (doc.primaryImage as Record<string, unknown>)
      : undefined;

  const tags = Array.isArray(doc.tags)
    ? doc.tags
        .map((tag) =>
          tag && typeof tag === "object" ? coerceText((tag as { value?: unknown }).value) : "",
        )
        .filter(Boolean)
    : [];

  return {
    artistBio: coerceText(doc.artistBio),
    artistName: coerceText(doc.artistName),
    artistSocial: coerceText(doc.artistSocial) || undefined,
    artistWebsite: coerceText(doc.artistWebsite) || undefined,
    description: coerceText(doc.description),
    dimensions: coerceText(doc.dimensions),
    image: getImageFromDoc(primaryImage, title),
    installationDate: coerceText(doc.installationDate),
    latitude: coerceNumber(doc.latitude),
    locationName: coerceText(doc.locationName),
    longitude: coerceNumber(doc.longitude),
    medium: coerceText(doc.medium),
    neighborhood: coerceText(doc.neighborhood),
    slug,
    source: "cms",
    submitterCredit: coerceText(doc.submitterCredit) || undefined,
    tags,
    title,
  };
};

const getCachedArtworks = unstable_cache(
  async () => {
    try {
      const payload = await getPayload({ config });
      const result = await payload.find({
        collection: "artworks",
        depth: 1,
        limit: 100,
        overrideAccess: false,
        pagination: false,
        sort: "-installationDate",
      });

      const docs = result.docs
        .map((doc) => mapArtworkDoc(doc as Record<string, unknown>))
        .filter((doc): doc is DisplayArtwork => Boolean(doc));

      if (docs.length > 0) {
        return docs;
      }
    } catch (error) {
      const nestedCause =
        error && typeof error === "object" && "cause" in error
          ? (error.cause as { code?: string; message?: string } | undefined)
          : undefined;
      const errorCode =
        error && typeof error === "object" && "code" in error
          ? String(error.code)
          : "";
      const message = error instanceof Error ? error.message.toLowerCase() : "";
      const causeMessage = nestedCause?.message?.toLowerCase() || "";

      const isFreshDatabaseState =
        errorCode === "SQLITE_ERROR" ||
        nestedCause?.code === "SQLITE_ERROR" ||
        message.includes("no such table") ||
        causeMessage.includes("no such table");

      if (!isFreshDatabaseState) {
        console.warn("Falling back to demo artwork data.", error);
      }
    }

    return demoArtworks;
  },
  ["public-artworks"],
  {
    revalidate: 3600,
    tags: ["artworks"],
  },
);

export const getPublicArtworks = async () => getCachedArtworks();

export const getPublicArtworkBySlug = async (slug: string) => {
  const artworks = await getPublicArtworks();
  return artworks.find((artwork) => artwork.slug === slug) ?? null;
};
