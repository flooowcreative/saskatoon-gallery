import Link from "next/link";

import { ArtworkCard } from "@/components/ArtworkCard";
import { getPublicArtworks } from "@/lib/artwork-data";

export default async function Home() {
  const artworks = await getPublicArtworks();
  const featured = artworks.slice(0, 3);
  const neighborhoodCount = new Set(artworks.map((artwork) => artwork.neighborhood)).size;
  const mediumCount = new Set(artworks.map((artwork) => artwork.medium)).size;

  return (
    <main className="page">
      <section className="hero surface">
        <div className="hero__copy">
          <p className="section-kicker">Saskatoon Street Art Archive</p>
          <h1>Discover public walls, murals, and painted corners across the city.</h1>
          <p className="hero__lede">
            Built to stay quick under heavy image loads, easy to curate in the backend, and
            welcoming to community submissions before anything goes public.
          </p>

          <div className="button-row">
            <Link className="button button--primary" href="/gallery">
              Explore the gallery
            </Link>
            <Link className="button button--secondary" href="/map">
              Open the Leaflet map
            </Link>
          </div>

          <div className="chip-row">
            {Array.from(new Set(artworks.map((artwork) => artwork.neighborhood)))
              .slice(0, 4)
              .map((neighborhood) => (
                <span key={neighborhood} className="chip">
                  {neighborhood}
                </span>
              ))}
          </div>
        </div>

        <div className="hero__stats">
          <div className="stat-card">
            <strong>{artworks.length}</strong>
            <span>Launch-ready artwork records</span>
          </div>
          <div className="stat-card">
            <strong>{neighborhoodCount}</strong>
            <span>Neighbourhood clusters for map browsing</span>
          </div>
          <div className="stat-card">
            <strong>{mediumCount}</strong>
            <span>Distinct mediums surfaced in filters</span>
          </div>
          <div className="stat-card">
            <strong>1-step</strong>
            <span>Community submission path into moderation</span>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="section-heading">
          <div>
            <p className="section-kicker">What This Starter Solves</p>
            <h2>Fast public discovery without turning the admin into a bottleneck.</h2>
          </div>
        </div>

        <div className="feature-grid">
          <article className="feature-card">
            <h3>Performance first</h3>
            <p>
              Uploads are shaped for responsive image sizes, the map loads on demand, and the
              public collection is cached for snappy browsing.
            </p>
          </article>
          <article className="feature-card">
            <h3>Moderation built in</h3>
            <p>
              Community submissions land in Payload as pending records. Approving one can
              publish a new artwork entry automatically.
            </p>
          </article>
          <article className="feature-card">
            <h3>Scalable content model</h3>
            <p>
              Artwork records carry the practical museum-style details you asked for, from
              artist info and dimensions to exact map location and story text.
            </p>
          </article>
        </div>
      </section>

      <section className="section">
        <div className="section-heading">
          <div>
            <p className="section-kicker">Featured Walls</p>
            <h2>Starter records to shape the gallery, detail pages, and map experience.</h2>
          </div>
          <Link className="text-link" href="/gallery">
            Browse all artworks
          </Link>
        </div>

        <div className="art-grid">
          {featured.map((artwork) => (
            <ArtworkCard artwork={artwork} key={artwork.slug} />
          ))}
        </div>
      </section>

      <section className="section section--split">
        <div className="surface surface--compact">
          <p className="section-kicker">Submission Workflow</p>
          <h2>Encourage community participation without losing editorial control.</h2>
          <ol className="step-list">
            <li>Visitors upload a photo, add a map pin, and describe what they found.</li>
            <li>You review pending submissions in Payload and approve only what belongs.</li>
            <li>Approved submissions can create public artwork entries automatically.</li>
          </ol>
          <Link className="button button--secondary" href="/submit">
            Test the public submission form
          </Link>
        </div>

        <div className="surface surface--compact">
          <p className="section-kicker">Mapping Strategy</p>
          <h2>Leaflet is isolated to the pages that need it, so the home page stays light.</h2>
          <p className="section-copy">
            The map view is ready for clustering, viewport-based loading, and a production tile
            provider when you move beyond this starter.
          </p>
          <Link className="button button--ghost" href="/map">
            See the map view
          </Link>
        </div>
      </section>
    </main>
  );
}
