import Image from "next/image";
import Link from "next/link";

import type { DisplayArtwork } from "../lib/artwork-data";

type ArtworkCardProps = {
  artwork: DisplayArtwork;
};

export function ArtworkCard({ artwork }: ArtworkCardProps) {
  return (
    <article className="art-card">
      <Link className="art-card__image-wrap" href={`/artworks/${artwork.slug}`}>
        <Image
          alt={artwork.image.alt}
          className="art-card__image"
          height={artwork.image.height}
          sizes="(max-width: 760px) 100vw, (max-width: 1200px) 50vw, 33vw"
          src={artwork.image.src}
          width={artwork.image.width}
        />
      </Link>

      <div className="art-card__body">
        <div className="art-card__meta">
          <span>{artwork.neighborhood}</span>
          <span>{artwork.medium}</span>
        </div>

        <div className="art-card__title-row">
          <div>
            <h3>{artwork.title}</h3>
            <p>{artwork.artistName}</p>
          </div>
          {artwork.source === "demo" ? <span className="badge">Demo Seed</span> : null}
        </div>

        <p className="art-card__description">{artwork.description}</p>

        <div className="art-card__footer">
          <span>{artwork.locationName}</span>
          <Link href={`/artworks/${artwork.slug}`}>View details</Link>
        </div>
      </div>
    </article>
  );
}
