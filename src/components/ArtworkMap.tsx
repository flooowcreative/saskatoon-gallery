"use client";

import { useEffect } from "react";

import Link from "next/link";
import {
  CircleMarker,
  MapContainer,
  Popup,
  TileLayer,
  useMap,
} from "react-leaflet";

import type { DisplayArtwork } from "../lib/artwork-data";

type ArtworkMapProps = {
  artworks: DisplayArtwork[];
  zoom?: number;
};

const defaultCenter: [number, number] = [52.1332, -106.6700];

function FitToMarkers({ artworks }: { artworks: DisplayArtwork[] }) {
  const map = useMap();

  useEffect(() => {
    if (artworks.length === 0) {
      map.setView(defaultCenter, 12);
      return;
    }

    if (artworks.length === 1) {
      map.setView([artworks[0].latitude, artworks[0].longitude], 14);
      return;
    }

    const bounds = artworks.map(
      (artwork) => [artwork.latitude, artwork.longitude] as [number, number],
    );

    map.fitBounds(bounds, {
      padding: [40, 40],
    });
  }, [artworks, map]);

  return null;
}

export function ArtworkMap({ artworks, zoom = 13 }: ArtworkMapProps) {
  return (
    <div className="art-map-shell">
      <MapContainer center={defaultCenter} className="art-map" scrollWheelZoom={false} zoom={zoom}>
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        <FitToMarkers artworks={artworks} />

        {artworks.map((artwork) => (
          <CircleMarker
            key={artwork.slug}
            center={[artwork.latitude, artwork.longitude]}
            pathOptions={{
              color: "#f4efe4",
              fillColor: "#dd5d31",
              fillOpacity: 0.92,
              weight: 2,
            }}
            radius={10}
          >
            <Popup>
              <div className="map-popup">
                <strong>{artwork.title}</strong>
                <span>{artwork.artistName}</span>
                <span>{artwork.locationName}</span>
                <Link href={`/artworks/${artwork.slug}`}>Open artwork</Link>
              </div>
            </Popup>
          </CircleMarker>
        ))}
      </MapContainer>
    </div>
  );
}
