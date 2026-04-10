import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div>
        <p className="site-footer__title">Built for discovery, moderation, and scale.</p>
        <p className="site-footer__copy">
          This starter uses demo seed records until real CMS content is added in the admin
          panel.
        </p>
      </div>

      <div className="site-footer__links">
        <Link href="/gallery">Browse the gallery</Link>
        <Link href="/map">Open the city map</Link>
        <Link href="/submit">Submit a sighting</Link>
      </div>
    </footer>
  );
}
