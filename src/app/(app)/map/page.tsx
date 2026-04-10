import type { Metadata } from "next";
import Link from "next/link";

import { ArtworkMapClient } from "@/components/ArtworkMapClient";
import { getPublicArtworks } from "@/lib/artwork-data";

export const metadata: Metadata = {
  title: "Map",
};

export default async function MapPage() {
  const artworks = await getPublicArtworks();

  return (
    <main className="page">
      <section className="map-layout">
        <div className="surface map-sidebar">
          <p className="section-kicker">Leaflet Map</p>
          <h1>See how the collection spreads across Saskatoon.</h1>
          <p className="section-copy">
            This page keeps the interactive map isolated from the rest of the site, which helps
            preserve fast load times for the gallery and marketing pages.
          </p>

          <div className="mini-list">
            {artworks.map((artwork) => (
              <Link className="mini-list__item" href={`/artworks/${artwork.slug}`} key={artwork.slug}>
                <strong>{artwork.title}</strong>
                <span>{artwork.locationName}</span>
              </Link>
            ))}
          </div>
        </div>

        <div className="surface map-panel">
          <ArtworkMapClient artworks={artworks} />
        </div>
      </section>
    </main>
  );
}
