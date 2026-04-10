import { revalidateTag } from "next/cache";
import type {
  CollectionAfterChangeHook,
  CollectionAfterDeleteHook,
} from "payload";

export const revalidateArtworksAfterChange: CollectionAfterChangeHook = async ({
  doc,
}) => {
  revalidateTag("artworks", "max");

  return doc;
};

export const revalidateArtworksAfterDelete: CollectionAfterDeleteHook = async ({
  doc,
}) => {
  revalidateTag("artworks", "max");

  return doc;
};
