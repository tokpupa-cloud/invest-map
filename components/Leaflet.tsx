"use client";
import React, { useEffect } from "react";
import { MapContainer, TileLayer, GeoJSON, useMap } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import "leaflet-defaulticon-compatibility";
import "leaflet-defaulticon-compatibility/dist/leaflet-defaulticon-compatibility.css";
import { FeatureCollection } from "@/constant/peta";

const parseDMS = (dmsString: string): number => {
  const parts = dmsString
    .split(/[°'"\s]+/)
    .filter((part) => part.trim() !== "");
  const degrees = parseFloat(parts[0]);
  const minutes = parseFloat(parts[1]) || 0;
  const seconds = parseFloat(parts[2]) || 0;
  const direction = parts[3];

  let decimal = degrees + minutes / 60 + seconds / 3600;
  if (direction === "S" || direction === "W") {
    decimal = -decimal;
  }
  return decimal;
};
// Komponen untuk update view
const MapViewUpdater = ({
  geojson,
  selectedFeaturesId,
}: {
  geojson: FeatureCollection;
  selectedFeaturesId: number | undefined;
}) => {
  const map = useMap();

  useEffect(() => {
    if (!geojson?.features.length) return;

    // Jika ada selectedFeaturesId, cari fitur yang sesuai
    // if (selectedFeaturesId !== undefined) {
    //   const selectedFeature = geojson.features.find(
    //     (feature) => feature.properties.OBJECTID === selectedFeaturesId
    //   );

    //   if (selectedFeature) {
    //     try {
    //       // Prioritaskan koordinat dari geometry jika ada
    //       if (selectedFeature.geometry?.coordinates) {
    //         const coords = [
    //           parseDMS(selectedFeature.properties.x),
    //           parseDMS(selectedFeature.properties.y),
    //         ];

    //         if (coords) {
    //           const [lng, lat] = coords;
    //           map.setView([lat, lng], 12); // Zoom lebih dekat untuk fitur terpilih
    //           return;
    //         }
    //       }

    //       // Fallback ke koordinat DMS dari properties jika geometry tidak valid
    //       if (selectedFeature.properties.x && selectedFeature.properties.y) {
    //         const lng = parseDMS(selectedFeature.properties.x);
    //         const lat = parseDMS(selectedFeature.properties.y);
    //         map.setView([lat, lng], 12);
    //         return;
    //       }
    //     } catch (error) {
    //       console.error("Error focusing on selected feature:", error);
    //     }
    //   }
    // }

    // Default behavior (jika tidak ada selectedFeaturesId atau tidak ditemukan)
    const firstFeature = geojson.features[0];
    // if (firstFeature.properties.x && firstFeature.properties.y) {
    //   try {
    //     const lng = parseDMS(firstFeature.properties.x);
    //     const lat = parseDMS(firstFeature.properties.y);
    //     map.setView([lat, lng], 10); // Zoom default lebih luas
    //   } catch (error) {
    //     console.error("Error parsing coordinates:", error);
    //   }
    // }
  }, [geojson, map, selectedFeaturesId]);

  return null;
};
const Leaflet = ({
  geojson,
  selectedFeaturesId,
}: {
  geojson: FeatureCollection;
  selectedFeaturesId: number | undefined;
}) => {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const onEachFeature = (feature: any, layer: any) => {
    layer.bindPopup(
      `Pemilik WIUP: ${feature.properties.nama_usaha}\nKomoditas: ${feature.properties.komoditas}`
    );
  };

  return (
    <MapContainer
      center={[-6.73, 108.5555]} // Fallback center
      zoom={13} // Fallback zoom
      scrollWheelZoom={true}
      style={{ height: "400px" }}
    >
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />

      <MapViewUpdater
        geojson={geojson}
        selectedFeaturesId={selectedFeaturesId}
      />

      {geojson?.features.map((feature) => (
        <GeoJSON
          key={feature.properties.OBJECTID}
          data={feature}
          onEachFeature={onEachFeature}
        />
      ))}
    </MapContainer>
  );
};

export default Leaflet;
