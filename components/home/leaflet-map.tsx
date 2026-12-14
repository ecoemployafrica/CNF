"use client";

import "leaflet/dist/leaflet.css";
import { MapContainer, TileLayer, CircleMarker, Popup } from "react-leaflet";
import { regions } from "@/components/home/regions";

export default function LeafletMap() {
  return (
    <MapContainer
      center={[7.6, -1.2]}
      zoom={6}
      scrollWheelZoom={false}
      className="size-full"
      aria-label="Map of Ghana showing CorpNation Foundation coverage"
    >
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      {regions.map((r) => (
        <CircleMarker
          key={r.city}
          center={r.coords}
          radius={r.status === "active" ? 14 : 9}
          pathOptions={{
            color: r.status === "active" ? "#1f5fd1" : "#0b1630",
            fillColor: r.status === "active" ? "#1f5fd1" : "#0b1630",
            fillOpacity: r.status === "active" ? 0.55 : 0.3,
            weight: 2,
          }}
        >
          <Popup>
            <strong>{r.city}</strong>
            <br />
            {r.impact}
          </Popup>
        </CircleMarker>
      ))}
    </MapContainer>
  );
}
