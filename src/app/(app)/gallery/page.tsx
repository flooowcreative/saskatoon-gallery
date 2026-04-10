import Link from "next/link";
import type { Metadata } from "next";

import { ArtworkCard } from "@/components/ArtworkCard";
import { getPublicArtworks } from "@/lib/artwork-data";

type GalleryPageProps = {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

export const metadata: Metadata = {
  title: "Gallery",
};

export default async function GalleryPage({ searchParams }: GalleryPageProps) {
  const artworks = await getPublicArtworks();
  const params = await searchParams;
  const neighborhood =
    typeof params.neighborhood === "string" ? params.neighborhood : "";
  const medium = typeof params.medium === "string" ? params.medium : "";

  const filtered = artworks.filter((artwork) => {
    const neighborhoodMatch = neighborhood
      ? artwork.neighborhood === neighborhood
      : true;
    const mediumMatch = medium ? artwork.medium === medium : true;

    return neighborhoodMatch && mediumMatch;
  });

  const neighborhoodOptions = Array.from(
    new Set(artworks.map((artwork) => artwork.neighborhood)),
  ).sort();
  const mediumOptions = Array.from(new Set(artworks.map((artwork) => artwork.medium))).sort();

  return (
    <main className="page">
      <section className="section-heading">
        <div>
          <p className="section-kicker">Gallery</p>
          <h1>Browse the public collection as a fast visual archive.</h1>
        </div>
        <p className="section-copy">
          Use these lightweight server-side filters now, then swap in pagination or infinite
          loading as the archive grows.
        </p>
      </section>

      <form className="filter-bar surface surface--compact">
        <label className="filter">
          <span>Neighbourhood</span>
          <select defaultValue={neighborhood} name="neighborhood">
            <option value="">All neighbourhoods</option>
            {neighborhoodOptions.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </label>

        <label className="filter">
          <span>Medium</span>
          <select defaultValue={medium} name="medium">
            <option value="">All mediums</option>
            {mediumOptions.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </label>

        <div className="filter-actions">
          <button className="button button--primary" type="submit">
            Apply filters
          </button>
          <Link className="button button--ghost" href="/gallery">
            Reset
          </Link>
        </div>
      </form>

      <section className="section">
        <div className="section-heading">
          <p className="section-copy">
            Showing {filtered.length} of {artworks.length} artworks.
          </p>
        </div>

        <div className="art-grid">
          {filtered.map((artwork) => (
            <ArtworkCard artwork={artwork} key={artwork.slug} />
          ))}
        </div>

        {filtered.length === 0 ? (
          <div className="empty-state surface surface--compact">
            <h2>No artworks match those filters yet.</h2>
            <p>Try a wider search, or clear the filters to view the full starter collection.</p>
          </div>
        ) : null}
      </section>
    </main>
  );
}
