import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";

import { ArtworkMapClient } from "@/components/ArtworkMapClient";
import { getPublicArtworkBySlug } from "@/lib/artwork-data";

type ArtworkDetailPageProps = {
  params: Promise<{
    slug: string;
  }>;
};

export async function generateMetadata({
  params,
}: ArtworkDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const artwork = await getPublicArtworkBySlug(slug);

  if (!artwork) {
    return {
      title: "Artwork Not Found",
    };
  }

  return {
    description: artwork.description,
    title: artwork.title,
  };
}

export default async function ArtworkDetailPage({ params }: ArtworkDetailPageProps) {
  const { slug } = await params;
  const artwork = await getPublicArtworkBySlug(slug);

  if (!artwork) {
    notFound();
  }

  return (
    <main className="page">
      <section className="detail-layout">
        <div className="surface detail-hero">
          <div className="detail-hero__image">
            <Image
              alt={artwork.image.alt}
              height={artwork.image.height}
              sizes="(max-width: 1100px) 100vw, 58vw"
              src={artwork.image.src}
              width={artwork.image.width}
            />
          </div>

          <div className="detail-hero__copy">
            <p className="section-kicker">{artwork.neighborhood}</p>
            <h1>{artwork.title}</h1>
            <p className="detail-artist">By {artwork.artistName}</p>
            <p className="section-copy">{artwork.description}</p>

            <div className="chip-row">
              {artwork.tags.map((tag) => (
                <span className="chip" key={tag}>
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="detail-grid">
          <section className="surface">
            <p className="section-kicker">Artwork Record</p>
            <div className="meta-grid">
              <div>
                <span>Location</span>
                <strong>{artwork.locationName}</strong>
              </div>
              <div>
                <span>Medium</span>
                <strong>{artwork.medium}</strong>
              </div>
              <div>
                <span>Dimensions</span>
                <strong>{artwork.dimensions || "Not yet recorded"}</strong>
              </div>
              <div>
                <span>Installed</span>
                <strong>{artwork.installationDate || "Date pending"}</strong>
              </div>
            </div>
          </section>

          <section className="surface">
            <p className="section-kicker">Artist</p>
            <h2>{artwork.artistName}</h2>
            <p className="section-copy">{artwork.artistBio}</p>
            <div className="link-row">
              {artwork.artistWebsite ? (
                <a href={artwork.artistWebsite} rel="noreferrer" target="_blank">
                  Website
                </a>
              ) : null}
              {artwork.artistSocial ? (
                <a href={artwork.artistSocial} rel="noreferrer" target="_blank">
                  Social
                </a>
              ) : null}
            </div>
          </section>
        </div>

        <section className="surface">
          <div className="section-heading">
            <div>
              <p className="section-kicker">On The Map</p>
              <h2>Anchor the artwork to a real city location.</h2>
            </div>
          </div>
          <ArtworkMapClient artworks={[artwork]} zoom={14} />
        </section>
      </section>
    </main>
  );
}
