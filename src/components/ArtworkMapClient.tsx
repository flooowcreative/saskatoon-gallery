"use client";

import dynamic from "next/dynamic";

import type { DisplayArtwork } from "../lib/artwork-data";

const LazyArtworkMap = dynamic(
  () => import("./ArtworkMap").then((module) => module.ArtworkMap),
  {
    loading: () => <div className="map-placeholder">Loading interactive map...</div>,
    ssr: false,
  },
);

type ArtworkMapClientProps = {
  artworks: DisplayArtwork[];
  zoom?: number;
};

export function ArtworkMapClient(props: ArtworkMapClientProps) {
  return <LazyArtworkMap {...props} />;
}
