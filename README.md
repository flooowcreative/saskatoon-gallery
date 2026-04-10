# Painted Prairie

A responsive gallery starter for documenting public street art in Saskatoon. The app combines a fast Next.js front end, a Leaflet-powered map, and a Payload CMS backend with a moderated community submission workflow.

## What is included

- Public home page, gallery, map, detail pages, and submission flow
- Payload admin at `/admin`
- Upload-enabled `media` collection with responsive image sizes
- `artworks` collection for the published archive
- `submissions` collection for community reports pending moderation
- Auto-promotion hook that can turn an approved submission into a public artwork record
- Demo seed artwork data shown automatically until real CMS content exists

## Local setup

1. Copy `.env.example` to `.env`.
2. Run `npm install`.
3. Start the app with `npm run dev`.
4. Visit [http://localhost:3000](http://localhost:3000) for the public site.
5. Visit [http://localhost:3000/admin](http://localhost:3000/admin) to create the first admin user.

## Why the dev script uses webpack

The project is pinned to `next dev --webpack` because Payload + SQLite has had Turbopack compatibility issues on some setups. This keeps local development predictable while still preserving the public-facing architecture.

## Production recommendations

- Move media off local disk to an object store or media CDN such as Cloudinary, S3, or R2.
- Swap SQLite for PostgreSQL before production launch.
- Add bot protection to the public submission form.
- Use a production map tile provider instead of relying on public OpenStreetMap tile servers.
- Add marker clustering and viewport-based data loading when the archive grows.

## Notes

- The image assets in the starter gallery are illustrative placeholders so the UI can be exercised immediately.
- Payload stores uploads locally in `/media` right now, which is intentionally simple for local development.
